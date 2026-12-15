# LIKHAYA B&B website

Every page is its own plain HTML file: index, about, rooms, gallery, facilities, booking, contact, faq.
Open any of them in Notepad or VS Code. Comments in the files (<!-- ... -->) say what to change.

## Common changes
- **New photo:** save it in `images/`, then copy an existing photo line and change the file name.
  Gallery: copy one `<button class="shot">` line in gallery.html. Room: change `<img src="images/...">` in the room card.
- **Room names, prices, guests, beds:** edit the room card. It appears on index.html AND rooms.html, so change both.
  If you rename a room, also update the booking.html drop-down and the `?room=` link.
- **Facilities:** remove the comment marks around an item in facilities.html and index.html.
- **Phone, email, WhatsApp:** search all files for `27723255877` and `likhayabnb@gmail.com`.
- **Facebook:** search for `facebook.com/search` and paste your page link.
- **Colours and spacing:** styles.css (colours are at the top).
- **Menu or footer:** the same block appears in every page, so change it in all eight.

## Run and publish
Double-click index.html. To publish, drag this folder onto https://app.netlify.com/drop.
Keep photos under about 300 KB each. Booking is enquiry-only: for live availability use a booking system such as NightsBridge.
