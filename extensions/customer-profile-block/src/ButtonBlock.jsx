import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Button,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function ButtonBlockExtension() {
  const settings = useSettings();
  
  const {
    button_text = '',
    button_url = '',
    button_style = 'primary',
    alignment = 'start',
    full_width = false,
    action_id = '',
    spacing = 'base',
  } = settings || {};

  if (!button_text || !button_url) return null;

  // Append action_id as URL parameter if provided
  let finalUrl = button_url;
  if (action_id) {
    const separator = button_url.includes('?') ? '&' : '?';
    finalUrl = `${button_url}${separator}action=${encodeURIComponent(action_id)}`;
  }

  const buttonElement = (
    <Button kind={button_style} to={finalUrl}>
      {button_text}
    </Button>
  );

  if (full_width) {
    return <BlockStack spacing={spacing}>{buttonElement}</BlockStack>;
  }

  return (
    <BlockStack spacing={spacing}>
      <InlineStack inlineAlignment={alignment}>
        {buttonElement}
      </InlineStack>
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <ButtonBlockExtension />
);
