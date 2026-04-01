import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Image,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function ImageBlockExtension() {
  const settings = useSettings();
  
  const {
    image_url = '',
    alt_text = 'Profile image',
    aspect_ratio = 3,
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  if (!image_url) return null;

  const imageElement = (
    <Image
      source={image_url}
      alt={alt_text}
      aspectRatio={parseFloat(aspect_ratio) || 3}
    />
  );

  if (full_width) {
    return <BlockStack spacing={spacing}>{imageElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {imageElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <ImageBlockExtension />
);
