# Demo Guide - My Furry Friend Food Finder

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## Testing the Application Flow

### 1. Welcome Screen
- **Feature**: Beautiful landing page with app introduction
- **Test**: Click the "🐕 Tap to Start Finding Food" button
- **Expected**: Navigate to Breed Selector

### 2. Breed Selector
- **Feature**: Choose between Purebred and Crossbreed
- **Test Cases**:
  - **Purebred Flow**: Select "Purebred" → Choose "Labrador Retriever" → Continue
  - **Crossbreed Flow**: Select "Crossbreed" → Choose "Golden Retriever" and "Poodle" → Continue
- **Expected**: Navigate to Life Stage Selector

### 3. Life Stage Selector
- **Feature**: Three large buttons for different age groups
- **Test Cases**:
  - Click "Birth to 12 Months" (Puppy)
  - Click "12 Months to 7 Years" (Adult)
  - Click "7 Years and Up" (Senior)
- **Expected**: Navigate to Results Screen

### 4. Results Screen
- **Feature**: Display matched food recommendations
- **Test Cases**:
  - **With Matches**: Should show food cards for matching breeds/life stages
  - **No Matches**: Should show helpful message to visit store
- **Navigation**: Test "Back" and "Start Over" buttons

## Sample Test Scenarios

### Scenario 1: Labrador Retriever Puppy
1. Welcome → Start
2. Breed: Purebred → Labrador Retriever
3. Life Stage: Birth to 12 Months
4. **Expected Result**: Should show "Purina Pro Plan Puppy - Large Breed"

### Scenario 2: Beagle Adult
1. Welcome → Start
2. Breed: Purebred → Beagle
3. Life Stage: 12 Months to 7 Years
4. **Expected Result**: Should show "Blue Buffalo Adult - Small Breed" and "Hill's Science Diet Adult - Small Breed"

### Scenario 3: Crossbreed Senior
1. Welcome → Start
2. Breed: Crossbreed → Golden Retriever + Poodle
3. Life Stage: 7 Years and Up
4. **Expected Result**: May show senior formulas or "No Exact Matches" message

## Touch Testing (Kiosk Mode)

### Desktop Testing
- Use mouse clicks to simulate touch interactions
- Test hover effects and button responsiveness

### Mobile/Tablet Testing
- Open browser developer tools
- Enable device simulation
- Test touch interactions and responsive design

### Kiosk-Specific Features
- **Large Touch Targets**: All buttons are minimum 80px height
- **Visual Feedback**: Hover and active states for all interactive elements
- **No Text Selection**: CSS prevents text selection for kiosk use
- **Responsive Design**: Works on various screen sizes

## Troubleshooting

### Common Issues
1. **Port 3000 in use**: Change port or kill existing process
2. **TypeScript errors**: Ensure all dependencies are installed
3. **Styling issues**: Check if Tailwind CSS is properly configured

### Development Tips
- Use browser dev tools to test responsive design
- Check console for any JavaScript errors
- Test navigation flow thoroughly
- Verify all buttons are accessible and functional

## Performance Notes

- **Fast Loading**: Optimized for kiosk use with minimal dependencies
- **Smooth Animations**: CSS transitions for better user experience
- **Touch Optimized**: Large buttons and intuitive navigation
- **Responsive**: Works on various screen sizes and orientations

## Next Steps for Production

1. **Add Real Images**: Replace placeholder images with actual food product photos
2. **Expand Database**: Add more breeds and food recommendations
3. **Analytics**: Add usage tracking for kiosk analytics
4. **Auto-Reset**: Implement inactivity timeout to return to welcome screen
5. **Print Functionality**: Add option to print recommendations
6. **Store Integration**: Connect to actual inventory system 