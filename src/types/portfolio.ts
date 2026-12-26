export interface NavItem {
  label: string;
  href: string;
  matchPaths: string[];
}

export interface Project {
  /** URL slug, e.g. "new-balance", "jd-family-1" */
  slug: string;
  /** Exact caption displayed below the homepage preview */
  title: string;
  /** HTML <title> prefix used on the project subpage */
  pageTitle: string;
  /** Display order on the homepage (1..n) */
  order: number;
  /** Path to local looping preview MP4 under /videos/ */
  previewVideo: string;
  /** Optional poster image shown before the first video frame */
  posterImage?: string;
  /** Aspect ratio for the homepage preview container */
  previewAspectRatio: string;
  /** Full-length Vimeo video ID */
  vimeoId: string;
  /** Optional Vimeo privacy hash (h=...) for unlisted videos */
  vimeoHash?: string;
  /** Exact Vimeo iframe title attribute */
  vimeoTitle: string;
  /** Aspect ratio CSS value for the subpage Vimeo embed */
  subpageAspectRatio: string;
  /** Subpage width tier matching the original Squarespace layout */
  subpageWidth: 'wide' | 'medium';
  /** Whether the homepage caption link opens in a new tab */
  openInNewTab: boolean;
  /** Whether this project is included in the build and homepage */
  published: boolean;
}

export interface PhotoItem {
  /** 1-based slide index */
  index: number;
  /** Path under /images/photo/ */
  src: string;
  /** Accessible alt text */
  alt: string;
  /** Natural image width in pixels */
  width: number;
  /** Natural image height in pixels */
  height: number;
}
