import React from 'react';
import {
  reactExtension,
  BlockStack,
  Text,
  Heading,
  Divider,
  InlineStack,
  Badge,
  Image,
  Link,
  Button,
  useSettings,
} from '@shopify/ui-extensions-react/customer-account';

function Extension() {
  const settings = useSettings();
  
  const {
    title = 'Welcome to Your Profile',
    show_banner = true,
    banner_image = '',
    welcome_text = '',
    show_primary_button = true,
    primary_button_text = '',
    primary_button_url = '',
    show_badges = true,
    badge1_text = '',
    badge2_text = '',
    show_links = true,
    link1_text = '',
    link1_url = '',
    link2_text = '',
    link2_url = '',
    link3_text = '',
    link3_url = '',
  } = settings || {};

  return (
    <BlockStack spacing="loose">
      {title && <Heading level={2}>{title}</Heading>}
      
      <Divider />
      
      {show_banner && banner_image && (
        <Image
          source={banner_image}
          alt="Profile banner"
          aspectRatio={3}
        />
      )}
      
      {welcome_text && (
        <Text size="medium">{welcome_text}</Text>
      )}
      
      {show_badges && (badge1_text || badge2_text) && (
        <>
          <InlineStack spacing="tight">
            {badge1_text && <Badge tone="success">{badge1_text}</Badge>}
            {badge2_text && <Badge tone="info">{badge2_text}</Badge>}
          </InlineStack>
          <Divider />
        </>
      )}
      
      {show_primary_button && primary_button_text && primary_button_url && (
        <>
          <Button kind="primary" to={primary_button_url}>
            {primary_button_text}
          </Button>
          <Divider />
        </>
      )}
      
      {show_links && (link1_text || link2_text || link3_text) && (
        <BlockStack spacing="tight">
          <Text emphasis="bold">Quick Links</Text>
          {link1_text && link1_url && (
            <Link to={link1_url}>{link1_text}</Link>
          )}
          {link2_text && link2_url && (
            <Link to={link2_url}>{link2_text}</Link>
          )}
          {link3_text && link3_url && (
            <Link to={link3_url}>{link3_text}</Link>
          )}
        </BlockStack>
      )}
    </BlockStack>
  );
}

export default reactExtension(
  'customer-account.profile.block.render',
  () => <Extension />
);
