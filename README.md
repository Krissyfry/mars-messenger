# MARS MESSENGER

Two people can join with the same room code. Messages arrive as a sound button. When the voice finishes reading, the words appear.

## Run it on your computer

1. In one terminal, start the server:

   ```sh
   cd server
   npm install
   npm start
   ```

2. In a second terminal, start the website:

   ```sh
   cd client
   npm install
   npm run dev
   ```

3. Open the website in two browser windows. Enter the same room code in both.

## Deploy

- Render runs the server. Use `server` as the root directory, `npm install` as the build command, and `npm start` as the start command.
- Vercel runs the website. Use `client` as the root directory and set `VITE_SERVER_URL` to the Render website address.

Messages are only sent live; this beginner version does not save chat history.

## Study copy

The `learning-copy` folder has commented copies of the app, server, and CSS to help explain how they work. These copies are for reading only; the website uses the files in `client/src` and `server`.
