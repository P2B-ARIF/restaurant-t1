import createImageUrlBuilder from '@sanity/image-url'
import { client } from './client'

const builder = createImageUrlBuilder(client)

export const urlFor = (source: any) => {
  // Check if source is missing or its asset reference is essentially empty/malformed
  const asset = source?.asset
  const assetId = asset?._id || asset?._ref || source?._id || source?._ref

  const isInvalid = !source || !assetId || assetId === "" || assetId === "image-"

  if (isInvalid) {
    const mock: any = {
      width: () => mock,
      height: () => mock,
      format: () => mock,
      fit: () => mock,
      quality: () => mock,
      url: () => 'https://via.placeholder.com/1920x1080?text=Image+Not+Found'
    }
    return mock
  }
  return builder.image(source)
}
