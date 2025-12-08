# react-native-avatar-circle
simple user avatar component which shows user image or its initials

---

## Installation

```bash
npm install react-native-avatar-circle
```

# or

```bash
yarn add react-native-avatar-circle
```

## Features

- Show image avatar using source
- Auto-generated initials avatar when no image
- Custom shapes — circle, rounded, square
- Auto background & text color based on name
- Fully customizable (size, colors, styles)
- Graceful fallback if image fails
- Supports forwardRef on all components
- Lightweight & dependency-free


## Usage/Examples

```javascript
import Avatar from "react-native-avatar-circle";

export default function App() {
  return (
   <Avatar
      size={60}
      name="John Doe"
      source={{ uri: "https://example.com/profile.jpg" }}
    />
  );
}
```
If the image fails, it automatically shows initials.

---

## 🤝 Contributors

Thanks to these amazing people:

- **Harshal Dhawale** – Author  