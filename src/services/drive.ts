import { Photo, ExifData } from '../types';

export const TODA_DRIVE_FOLDER_ID = '1qBxOSMZ77jYzGWPkb9YSo9kza2C2dA0l';

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  webContentLink?: string;
  description?: string;
  imageMediaMetadata?: {
    width?: number;
    height?: number;
    rotation?: number;
    location?: {
      latitude?: number;
      longitude?: number;
      altitude?: number;
    };
    cameraMake?: string;
    cameraModel?: string;
    exposureTime?: number;
    aperture?: number;
    flashUsed?: boolean;
    focalLength?: number;
    isoSpeed?: number;
    meteringMode?: string;
    sensor?: string;
    exposureMode?: number;
    colorSpace?: string;
    whiteBalance?: string;
    exposureBias?: number;
    maxApertureValue?: number;
    subjectDistance?: number;
    lens?: string;
  };
}

export async function fetchDriveFolderPhotos(
  folderId: string = TODA_DRIVE_FOLDER_ID,
  accessToken?: string | null
): Promise<Photo[]> {
  // If no accessToken is present yet, skip Drive REST API call to prevent unregistered caller error
  if (!accessToken) {
    return [];
  }

  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${accessToken}`,
    };

    const query = `'${folderId}' in parents and trashed = false and mimeType contains 'image/'`;
    const fields = 'files(id,name,mimeType,thumbnailLink,webContentLink,description,imageMediaMetadata,createdTime)';
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=${encodeURIComponent(fields)}&pageSize=50&orderBy=name`;

    const res = await fetch(url, { headers });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error?.message || `Failed to fetch files: ${res.statusText}`);
    }

    const data = await res.json();
    const rawFiles: DriveFileItem[] = data.files || [];
    // Ensure unique files by ID
    const seenFileIds = new Set<string>();
    const files = rawFiles.filter((f) => {
      if (!f.id || seenFileIds.has(f.id)) return false;
      seenFileIds.add(f.id);
      return true;
    });

    // Map each Drive file to a Photo
    const photos: Photo[] = await Promise.all(
      files.map(async (file, index) => {
        const title = formatTitleFromFileName(file.name);
        const meta = file.imageMediaMetadata;
        const width = meta?.width || 1200;
        const height = meta?.height || 900;
        const isTall = height > width;

        // Build camera exif details
        const camera = meta?.cameraModel
          ? `${meta.cameraMake ? meta.cameraMake + ' ' : ''}${meta.cameraModel}`
          : 'Hasselblad 907X';
        const lens = meta?.lens || 'XCD 45mm / 80mm';
        const focalLength = meta?.focalLength ? `${Math.round(meta.focalLength)}mm` : '50mm';
        const aperture = meta?.aperture ? `f/${meta.aperture.toFixed(1)}` : 'f/2.8';
        const shutterSpeed = meta?.exposureTime
          ? meta.exposureTime < 1
            ? `1/${Math.round(1 / meta.exposureTime)}s`
            : `${meta.exposureTime}s`
          : '1/250s';
        const iso = meta?.isoSpeed ? `${meta.isoSpeed}` : '100';

        const exif: ExifData = {
          camera,
          lens,
          focalLength,
          aperture,
          shutterSpeed,
          iso,
          location: 'Nilgiri Hills, Toda Settlement',
          year: '2025',
        };

        // If we have an authenticated token, we can fetch media blob or use high-res Drive view
        let directUrl = `https://lh3.googleusercontent.com/d/${file.id}=w2400`;
        let thumbUrl = `https://lh3.googleusercontent.com/d/${file.id}=w800`;

        if (accessToken) {
          try {
            // Attempt to pre-fetch authenticated image blob for guaranteed iframe display
            const imgRes = await fetch(`https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            if (imgRes.ok) {
              const blob = await imgRes.blob();
              const objectUrl = URL.createObjectURL(blob);
              directUrl = objectUrl;
              thumbUrl = objectUrl;
            }
          } catch {
            // fallback to high-res thumbnail
          }
        }

        return {
          id: `drive-${file.id || index}`,
          title,
          category: 'toda',
          aspectRatio: isTall ? 'tall' : 'wide',
          url: directUrl,
          thumbnailUrl: thumbUrl,
          caption: file.description || `Toda Community heritage and landscape study, Nilgiri Hills. (${file.name})`,
          exif,
        };
      })
    );

    return photos;
  } catch (error) {
    console.error('Error fetching Google Drive folder photos:', error);
    throw error;
  }
}

function formatTitleFromFileName(filename: string): string {
  // Remove file extension
  const clean = filename.replace(/\.[^/.]+$/, '');
  // Replace underscores and hyphens with spaces
  const spaced = clean.replace(/[-_]+/g, ' ');
  // Capitalize words
  return spaced
    .split(' ')
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''))
    .join(' ');
}
