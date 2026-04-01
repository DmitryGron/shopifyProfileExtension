import React, { useState } from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  TextField,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function TextareaBlockExtension() {
  const settings = useSettings();
  const [value, setValue] = useState('');
  
  const {
    label = 'Message',
    placeholder = '',
    field_name = 'message',
    required = false,
    rows = 4,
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
      multiline={rows}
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
  () => <TextareaBlockExtension />
);
