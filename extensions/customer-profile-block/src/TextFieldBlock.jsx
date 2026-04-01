import React, { useState } from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  TextField,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function TextFieldBlockExtension() {
  const settings = useSettings();
  const [value, setValue] = useState('');
  
  const {
    label = 'Text Field',
    placeholder = '',
    field_name = 'field',
    required = false,
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  const fieldElement = (
    <TextField
      label={label}
      value={value}
      onChange={setValue}
      placeholder={placeholder}
      required={required}
      name={field_name}
    />
  );

  if (full_width) {
    return <BlockStack spacing={spacing}>{fieldElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {fieldElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <TextFieldBlockExtension />
);
