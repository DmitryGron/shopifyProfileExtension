import React from 'react';
import {
  reactExtension,
  BlockStack,
  Divider,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function DividerBlockExtension() {
  const settings = useSettings();
  
  const {
    spacing = 'base',
  } = settings || {};

  return (
    <BlockStack spacing={spacing}>
      <Divider />
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <DividerBlockExtension />
);
