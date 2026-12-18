import Mux from '@mux/mux-node';

export const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID!,
  tokenSecret: process.env.MUX_TOKEN_SECRET!,
});

export async function createDirectUpload(corsOrigin: string) {
  const upload = await mux.video.uploads.create({
    new_asset_settings: {
      playback_policy: ['public'],
      encoding_tier: 'smart',
    },
    cors_origin: corsOrigin,
  });
  return upload;
}

export async function getAsset(assetId: string) {
  return mux.video.assets.retrieve(assetId);
}

export async function deleteAsset(assetId: string) {
  return mux.video.assets.delete(assetId);
}

export function getPlaybackUrl(playbackId: string) {
  return `https://stream.mux.com/${playbackId}.m3u8`;
}

export function getThumbnailUrl(playbackId: string, time = '0') {
  return `https://image.mux.com/${playbackId}/thumbnail.jpg?time=${time}`;
}

export function getAnimatedThumbnailUrl(playbackId: string) {
  return `https://image.mux.com/${playbackId}/animated.gif`;
}

export function getStoryboardUrl(playbackId: string) {
  return `https://image.mux.com/${playbackId}/storyboard.vtt`;
}
