import React, { useState } from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Checkbox,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function CheckboxBlockExtension() {
  const settings = useSettings();
  const [checked, setChecked] = useState(false);
  
  const {
    label = 'Checkbox Option',
    field_name = 'checkbox',
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  const checkboxElement = (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      name={field_name}
    >
      {label}
    </Checkbox>
  );

  if (full_width) {
    return <BlockStack spacing={spacing}>{checkboxElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {checkboxElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <CheckboxBlockExtension />
);
