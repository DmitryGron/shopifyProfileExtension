# Configuration Examples

This file contains examples of different configurations you can use in `config.js`.

## Available Component Types

### 1. Heading

```javascript
{
  type: "heading",
  content: "Your Heading Text",
  level: 2  // 1-3
}
```

### 2. Text

```javascript
{
  type: "text",
  content: "Your text content here",
  emphasis: "bold",  // Optional: "bold" or undefined
  size: "medium"     // Optional: "small", "medium", "large"
}
```

### 3. Divider

```javascript
{
  type: "divider";
}
```

### 4. Image

```javascript
{
  type: "image",
  source: "https://example.com/image.jpg",
  alt: "Image description",
  aspectRatio: 2  // Width/height ratio (e.g., 2 = 2:1)
}
```

### 5. Badges

```javascript
{
  type: "badges",
  items: [
    { text: "Active", tone: "success" },
    { text: "Premium", tone: "info" },
    { text: "New", tone: "attention" }
  ]
  // Available tones: "success", "info", "attention", "critical", "warning"
}
```

### 6. Button (Single)

```javascript
{
  type: "button",
  text: "Shop Now",
  url: "https://example.com/shop",
  kind: "primary",      // Optional: "primary", "secondary", "plain"
  external: true        // Optional: defaults to true for external links
}
```

### 7. Buttons (Multiple)

```javascript
{
  type: "buttons",
  items: [
    { text: "View Products", url: "https://example.com/products", kind: "primary" },
    { text: "Contact Us", url: "https://example.com/contact", kind: "secondary" }
  ]
  // Available kinds: "primary", "secondary", "plain"
}
```

### 8. Links

```javascript
{
  type: "links",
  items: [
    { text: "Link Text", url: "https://example.com" },
    { text: "Another Link", url: "https://example.com/page" }
  ]
}
```

### 9. Video

```javascript
{
  type: "video",
  source: "https://www.youtube.com/embed/VIDEO_ID",
  title: "Video Title"  // Optional
}
```

### 10. API Data

```javascript
{
  type: "api-data",
  fields: [
    { key: "loyaltyPoints", label: "Points" },
    { key: "membershipTier", label: "Membership Level" }
  ]
}
```

---

## Complete Example Configurations

### Example 1: Loyalty Program

```javascript
export const contentConfig = {
  title: "Loyalty Rewards",

  sections: [
    {
      type: "heading",
      content: "Your Rewards Status",
      level: 2,
    },
    {
      type: "badges",
      items: [
        { text: "Gold Member", tone: "success" },
        { text: "1,250 Points", tone: "info" },
      ],
    },
    {
      type: "divider",
    },
    {
      type: "text",
      content: "Redeem your points for exclusive rewards and discounts!",
      emphasis: "bold",
    },
    {
      type: "links",
      items: [
        { text: "View Rewards Catalog", url: "https://yourstore.com/rewards" },
        { text: "Points History", url: "https://yourstore.com/points-history" },
      ],
    },
  ],
};
```

### Example 2: Subscription/Membership Info

```javascript
export const contentConfig = {
  title: "Your Membership",

  sections: [
    {
      type: "image",
      source: "https://yourcdn.com/membership-banner.jpg",
      alt: "Membership banner",
      aspectRatio: 3,
    },
    {
      type: "heading",
      content: "Premium Member Benefits",
      level: 2,
    },
    {
      type: "text",
      content: "Active until: December 31, 2026",
    },
    {
      type: "divider",
    },
    {
      type: "text",
      content: "Your Benefits:",
      emphasis: "bold",
    },
    {
      type: "badges",
      items: [
        { text: "Free Shipping", tone: "success" },
        { text: "Early Access", tone: "info" },
        { text: "10% Off", tone: "attention" },
      ],
    },
    {
      type: "links",
      items: [
        {
          text: "Manage Subscription",
          url: "https://yourstore.com/subscription",
        },
        { text: "View Benefits Guide", url: "https://yourstore.com/benefits" },
      ],
    },
  ],
};
```

### Example 3: With API Integration

```javascript
export const contentConfig = {
  title: "Your Account Dashboard",

  sections: [
    {
      type: "heading",
      content: "Account Overview",
      level: 2,
    },
    {
      type: "api-data",
      fields: [
        { key: "customerName", label: "Name" },
        { key: "loyaltyPoints", label: "Loyalty Points" },
        { key: "membershipTier", label: "Tier" },
        { key: "lastPurchase", label: "Last Purchase" },
      ],
    },
    {
      type: "divider",
    },
    {
      type: "text",
      content: "Special offers just for you!",
    },
    {
      type: "image",
      source: "https://yourcdn.com/special-offer.jpg",
      alt: "Special offer",
      aspectRatio: 2,
    },
  ],
};

export const apiConfig = {
  enabled: true,
  endpoint: "https://your-api.com/api/customer-profile",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    // Add authentication headers if needed
    // "Authorization": "Bearer YOUR_TOKEN"
  },
};
```

### Example 4: Content Hub with Videos

```javascript
export const contentConfig = {
  title: "Resources & Guides",

  sections: [
    {
      type: "heading",
      content: "How-To Videos",
      level: 2,
    },
    {
      type: "video",
      source: "https://www.youtube.com/embed/VIDEO_ID_1",
      title: "Getting Started Guide",
    },
    {
      type: "divider",
    },
    {
      type: "video",
      source: "https://www.youtube.com/embed/VIDEO_ID_2",
      title: "Advanced Tips & Tricks",
    },
    {
      type: "divider",
    },
    {
      type: "heading",
      content: "Helpful Links",
      level: 3,
    },
    {
      type: "links",
      items: [
        { text: "Documentation", url: "https://yourstore.com/docs" },
        { text: "FAQ", url: "https://yourstore.com/faq" },
        { text: "Contact Support", url: "https://yourstore.com/support" },
      ],
    },
  ],
};
```

---

## Tips for Customization

1. **Mix and Match**: Combine different component types to create rich layouts
2. **API Integration**: Enable API fetching to display dynamic customer data
3. **Images**: Use high-quality images with appropriate aspect ratios
4. **Links**: Always provide external links to additional resources
5. **Badges**: Use appropriate tones to convey status/urgency
6. **Keep it Simple**: Don't overwhelm users with too much content

## API Response Format

If using API integration, your API should return JSON like:

```json
{
  "customerName": "John Doe",
  "loyaltyPoints": 1250,
  "membershipTier": "Gold",
  "lastPurchase": "2026-03-15"
}
```

Then map these fields in the `api-data` section configuration.
