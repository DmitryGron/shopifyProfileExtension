import React from 'react';
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Button,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function FormSubmitBlockExtension() {
  const settings = useSettings();
  
  const {
    button_text = 'Submit',
    submit_url = '/pages/thank-you',
    button_style = 'primary',
    alignment = 'start',
    full_width = false,
    spacing = 'base',
  } = settings || {};

  const handleSubmit = () => {
    // Collect form data from all form fields on the page
    const formElements = document.querySelectorAll('[name]');
    const formData = {};
    
    formElements.forEach(element => {
      if (element.name) {
        if (element.type === 'checkbox') {
          formData[element.name] = element.checked;
        } else {
          formData[element.name] = element.value || '';
        }
      }
    });

    // Build URL with query parameters
    const params = new URLSearchParams();
    Object.keys(formData).forEach(key => {
      if (formData[key]) {
        params.append(key, formData[key]);
      }
    });

    const finalUrl = `${submit_url}?${params.toString()}`;
    
    // Navigate to submit URL with form data
    window.location.href = finalUrl;
  };

  const buttonElement = (
    <Button kind={button_style} onPress={handleSubmit}>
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
  () => <FormSubmitBlockExtension />
);
