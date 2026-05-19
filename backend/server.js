import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();

const corsOptions = {
  /* The line `// origin: '*',` is a commented-out line in the CORS options object. In CORS
  (Cross-Origin Resource Sharing), the `origin` property is used to specify which origins are
  allowed to access the server's resources. */
  // origin: '*',
  // credentials: true,
  // methods: [ 'GET', 'POST', 'OPTIONS', 'PUT', 'DELETE' ],
  // allowedHeaders: [ 'Authorization', 'Content-Type', 'Accept', 'Origin', 'User-Agent', 'DNT', 'Cache-Control', 'X-Mx-ReqToken' ],
  // optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(
  bodyParser.json({
    type(req) {
      return true;
    }
  })
);
app.use(function (req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
});

const notes = [];
let nextId = 1;

app.get('/notes', (req, res) => {
  console.log('notes=', JSON.stringify(notes));
  res.send(JSON.stringify(notes));
});

app.post('/notes', (req, res) => {
  notes.push({ ...req.body, id: nextId++ });
  res.status(204);
  res.end();
});

app.delete('/notes/:id', (req, res) => {
  const noteId = Number(req.params.id);
  const index = notes.findIndex((o) => o.id === noteId);
  if (index !== -1) {
    notes.splice(index, 1);
  }
  res.status(204);
  res.end();
});

const port = process.env.PORT || 7075;
app.listen(port, () => console.log(`The server is running on http://localhost:${port}`));
