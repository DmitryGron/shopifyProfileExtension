import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Text,
  Heading,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function TextBlockExtension() {
  const settings = useSettings();
  
  const {
    text_type = 'paragraph',
    content = '',
    size = 'medium',
    emphasis = 'normal',
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  if (!content) return null;

  const textContent = text_type === 'heading' ? (
    <Heading level={2}>{content}</Heading>
  ) : (
    <Text size={size} emphasis={emphasis === 'bold' ? 'bold' : undefined}>
      {content}
    </Text>
  );

  if (full_width) {
    return <BlockStack spacing={spacing}>{textContent}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {textContent}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <TextBlockExtension />
);
