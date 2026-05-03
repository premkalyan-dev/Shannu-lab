// Serve static files from React build folder (only in production)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
}

// Your existing /report route should now serve the React app
app.get('/report', validateSignedRequest, (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});