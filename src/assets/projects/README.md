# Screenshots & Imagini Proiecte

Aici poți salva capturile de ecran din proiectele tale.

### 📐 Dimensiuni recomandate:
1. **Desktop / Web Screenshot**:
   - Raport de aspect: `16:10` sau `16:9` (ex: `1920x1200` sau `1280x800`).
   - Format recomandat: `.webp` sau `.png`.
   - Exemplu: `culture-node-desktop.webp`, `flutter-web.webp`.

2. **Mobile Screenshot**:
   - Raport de aspect: `9:19.5` (captură standard de iPhone sau Android, ex: `1179x2556` sau `1080x2340`).
   - Format recomandat: `.webp` sau `.png`.
   - Exemplu: `culture-node-mobile.webp`, `flutter-mobile.webp`, `ios-mobile.webp`.

### 🔗 Cum le conectezi în `src/data/projects.js`:
```javascript
import cultureDesktop from "../assets/projects/culture-node-desktop.webp";
import cultureMobile from "../assets/projects/culture-node-mobile.webp";

// În array-ul de proiecte:
{
  id: "culture-node",
  // ...
  desktopImage: cultureDesktop,
  mobileImage: cultureMobile,
}
```
*Dacă laşi `desktopImage: null` sau `mobileImage: null`, componenta `ProjectDualMockup` va genera automat o interfață grafică procedurală modernă în stilul proiectului tău.*
