import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Badge,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function BadgeBlockExtension() {
  const settings = useSettings();
  
  const {
    badge_text = '',
    badge_tone = 'info',
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  if (!badge_text) return null;

  const badgeElement = <Badge tone={badge_tone}>{badge_text}</Badge>;

  if (full_width) {
    return <BlockStack spacing={spacing}>{badgeElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {badgeElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <BadgeBlockExtension />
);
