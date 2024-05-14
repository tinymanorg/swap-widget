<img src="./public/tinymanlogo.svg"/>

# Tinyman Swap Widget [WIP]

Swap widget application developed with React. It is intended to be used in an iframe on other applications that wants to integrate the swap functionality.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm run storybook`

Runs the storybook application in the development mode.\
Open [http://localhost:6006](http://localhost:6006) to view it in the browser.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run build-and-deploy`

This will first build the application, then deploy the app to GitHub Pages, using the `gh-pages` branch.

> :warning: In case of repository name change, the `homepage` field in `package.json` must be updated.

## 💬 Message types for communication between the parent app and the widget

If the parent application prefers to use its own wallet connection to sign the transactions, the widget will use `postMessage` API to communicate with the parent app, and it will use the following message types:

### ↗️ Messages sent by the widget

- `TXN_SIGN_REQUEST`
  The widget will send this message, alongside with `txn` field. The parent app should sign the transaction and send it back to the widget using the `TXN_SIGN_RESPONSE` message type. Please refer to "Messages expected by the widget" section for more details.

- `TXN_SIGN_REQUEST_TIMEOUT`
  In case the parent app fails to sign the transaction within some time, the widget will stop waiting for the response and send this message to the parent app. If the parent app sends the `TXN_SIGN_RESPONSE` message after this, the widget will ignore it.

### ↘️ Messages expected by the widget (sent by the parent app)

- `TXN_SIGN_RESPONSE`
  The parent app should send this message, alongside with the `txn` field, after signing the transaction. The widget will then send the transaction to the blockchain.
- `FAILED_TXN_SIGN` _(Optional)_
  In case the parent app fails to sign the transaction, it can send this message to the widget, alongside with the `error` field. So the widget can display the error to the user.
