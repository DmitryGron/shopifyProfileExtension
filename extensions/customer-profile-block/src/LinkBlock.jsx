import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Link,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function LinkBlockExtension() {
  const settings = useSettings();
  
  const {
    link_text = '',
    link_url = '',
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  if (!link_text || !link_url) return null;

  const linkElement = <Link to={link_url}>{link_text}</Link>;

  if (full_width) {
    return <BlockStack spacing={spacing}>{linkElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {linkElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <LinkBlockExtension />
);
