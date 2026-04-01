# Theme Editor Customization Guide

Your extension is now fully customizable through the Shopify theme editor!

## How It Works

All settings appear in the Shopify theme customizer sidebar when you add this extension to your customer account profile page. No code changes needed - just point and click!

## Available Settings

### Section Title
- **Type**: Text field
- **Default**: "Welcome to Your Profile"
- **What it does**: Main heading at the top of the section

### Show Banner Image
- **Type**: Checkbox
- **Default**: On
- **What it does**: Toggle the banner image visibility

### Banner Image URL
- **Type**: URL field
- **Default**: Placeholder image
- **What it does**: URL of the banner image to display
- **Tip**: Use your Shopify Files or any image CDN

### Welcome Message
- **Type**: Multi-line text
- **Default**: "Manage your account and view exclusive offers below."
- **What it does**: Welcome text below the banner

### Show Primary Button
- **Type**: Checkbox
- **Default**: On
- **What it does**: Toggle the main call-to-action button

### Primary Button Text
- **Type**: Text field
- **Default**: "Shop Now"
- **What it does**: Text displayed on the button

### Primary Button URL
- **Type**: URL field
- **Default**: https://example.com/shop
- **What it does**: Where the button links to

### Show Status Badges
- **Type**: Checkbox
- **Default**: On
- **What it does**: Toggle visibility of status badges

### Badge 1 Text & Badge 2 Text
- **Type**: Text fields
- **Defaults**: "Premium Member", "Verified"
- **What it does**: Text for two status badges
- **Note**: Badge 1 = green, Badge 2 = blue

### Show Quick Links
- **Type**: Checkbox
- **Default**: On
- **What it does**: Toggle the links section

### Link 1, 2, 3 Text & URLs
- **Type**: Text + URL fields
- **What it does**: Up to 3 custom links
- **Tip**: Leave text empty to hide a specific link

## Step-by-Step Customization

### 1. Deploy the Extension
```bash
npm run dev    # For testing
npm run deploy # For production
```

### 2. Access Theme Editor
1. Go to Shopify Admin
2. **Settings** → **Customer accounts**
3. Ensure **New customer accounts** is enabled
4. Click **Customize**

### 3. Add the Extension
1. In the theme editor, navigate to **Profile** page
2. Click **Add section** or **Add block**
3. Look for **"customer-profile-block"**
4. Click to add it

### 4. Customize Settings
The settings panel will appear on the right side. All available options will be listed there.

### 5. Preview & Save
- Changes appear live in the preview
- Click **Save** when done

## Common Use Cases

### For E-commerce Store
```
Title: "Your Member Dashboard"
Banner: Product collection banner
Button: "Shop New Arrivals" → /collections/new
Badges: "VIP Member", "Free Shipping"
Links: 
  - "Order History" → /account/orders
  - "Wishlist" → /pages/wishlist
  - "Support" → /pages/contact
```

### For Membership Site
```
Title: "Member Benefits"
Banner: Membership tier image
Button: "View Exclusive Content" → /pages/members
Badges: "Gold Tier", "Active"
Links:
  - "Resources" → /pages/resources
  - "Community" → /pages/community
  - "Renew Membership" → /pages/renew
```

### For Service Business
```
Title: "Account Overview"
Banner: Service banner
Button: "Book Appointment" → /pages/booking
Badges: "Active Client", "Premium Plan"
Links:
  - "My Appointments" → /pages/appointments
  - "Invoices" → /account/invoices
  - "Contact Support" → /pages/support
```

## Tips

- **Images**: Upload to Shopify Files for best performance
- **URLs**: Use relative URLs (e.g., `/collections/new`) for internal links
- **Testing**: Use dev mode to test before deploying to production
- **Toggles**: Hide sections you don't need with the Show/Hide checkboxes
- **Empty fields**: Leave text fields empty to hide specific elements

## Adding More Settings

Want more customization options? Edit `shopify.extension.toml`:

```toml
[[extensions.settings.fields]]
id = "custom_field_id"
name = "Display Name"
type = "single_line_text_field"  # or boolean, url, etc.
default = "Default value"
```

Then access it in `BlockExtension.jsx`:
```javascript
const customField = settings.custom_field_id;
```

## Troubleshooting

**Extension not appearing in theme editor?**
- Make sure you've deployed the extension
- Check that you're using the new customer account experience
- Refresh the theme editor

**Settings not saving?**
- Click the Save button in the top right
- Check for any error messages

**Changes not appearing?**
- Hard refresh the customer account page (Cmd/Ctrl + Shift + R)
- Check that the extension is enabled and visible in theme editor
