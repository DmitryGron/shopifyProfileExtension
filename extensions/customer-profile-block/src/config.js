export const contentConfig = {
  title: "My Custom Profile Section",
  apiEndpoint: null,
  
  sections: [
    {
      type: "heading",
      content: "Welcome to Your Profile",
      level: 2
    },
    {
      type: "text",
      content: "Customize this section by editing the config.js file.",
      emphasis: "bold"
    },
    {
      type: "divider"
    },
    {
      type: "image",
      source: "https://via.placeholder.com/600x200?text=Your+Banner+Image",
      alt: "Profile banner",
      aspectRatio: 3
    },
    {
      type: "text",
      content: "Check out our latest updates and offerings below:"
    },
    {
      type: "badges",
      items: [
        { text: "Premium Member", tone: "success" },
        { text: "Verified", tone: "info" }
      ]
    },
    {
      type: "divider"
    },
    {
      type: "button",
      text: "Shop Now",
      url: "https://example.com/shop",
      kind: "primary"
    },
    {
      type: "divider"
    },
    {
      type: "buttons",
      items: [
        { text: "Visit Our Blog", url: "https://example.com/blog", kind: "secondary" },
        { text: "Support Center", url: "https://example.com/support", kind: "secondary" }
      ]
    },
    {
      type: "divider"
    },
    {
      type: "links",
      items: [
        { text: "Community Forum", url: "https://example.com/forum" },
        { text: "Documentation", url: "https://example.com/docs" }
      ]
    },
    {
      type: "divider"
    },
    {
      type: "video",
      source: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Welcome Video"
    }
  ]
};

export const apiConfig = {
  enabled: false,
  endpoint: "https://your-api.com/customer-data",
  method: "GET",
  headers: {
    "Content-Type": "application/json"
  },
  dataMapping: {
    pointsField: "loyaltyPoints",
    tierField: "membershipTier",
    nameField: "customerName"
  }
};
