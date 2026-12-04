# Online Sales — Step 1

Online Sales appears before Inventory. Orders has a clipboard icon.
Paste customer messages to generate editable customer, order line, delivery and payment fields.
Multiple products are supported. Missing city and township are left blank for review.
The provided Italian summer example produces 84,800 products + 3,500 delivery = 88,300 MMK, COD.
Myanmar address text and phone number leading zero are preserved.
Order numbers are assigned after confirmation. Saved orders can be reopened from recent orders.
The server calculates totals and prevents duplicate submissions using a request key.

This phase stores reviewed product-name snapshots. It does not match product SKUs, reserve/deduct stock,
dispatch warehouse goods, or post accounting payments. Parsing supports the supplied structured format;
unrecognized text is retained with review warnings. Additional message formats can be added incrementally.

Validation: 14 automated tests passed, plus desktop/mobile browser workflow under Helmet.
Database tests use a SQLite fixture; production MySQL migration still needs to be applied by the installer.
Source base: luxurioffice commit 996a5c66c03010c629b6a1ad6221a37bca19d1f0.
No deployment or Git push was performed.

Route fix: dashboard opens /online-sales/orders directly. The legacy module page also has an active Orders link. Install the route hook and restart the running Node app.
