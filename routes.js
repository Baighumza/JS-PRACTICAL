import express from 'express';
import { nanoid } from 'nanoid';
import Url from './mongo.js';

const router = express.Router();

// POST /shorturl - Create a shortened URL
router.post('/shorturl', async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ error: 'longUrl is required' });
    }

    // Generate a unique short ID
    const shortId = nanoid(8); // 8 character short ID

    // Create new URL document
    const newUrl = new Url({
      shortId,
      longUrl
    });

    // Save to database
    await newUrl.save();

    // Return the shortened URL
    res.json({
      shortUrl: `http://localhost:3000/${shortId}`,
      shortId,
      longUrl
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /:shortid - Redirect to original URL
router.get('/:shortid', async (req, res) => {
  try {
    const { shortid } = req.params;

    // Find the URL in database
    const urlDoc = await Url.findOne({ shortId: shortid });

    if (!urlDoc) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // Increment access count
    urlDoc.accessCount += 1;
    await urlDoc.save();

    // Redirect to original URL
    res.redirect(urlDoc.longUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// PATCH /:shortid - Update the URL or access count
router.patch('/:shortid', async (req, res) => {
  try {
    const { shortid } = req.params;
    const { longUrl, accessCount } = req.body;

    // Find the URL
    const urlDoc = await Url.findOne({ shortId: shortid });

    if (!urlDoc) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // Update fields if provided
    if (longUrl !== undefined) {
      urlDoc.longUrl = longUrl;
    }
    if (accessCount !== undefined) {
      urlDoc.accessCount = accessCount;
    }

    // Save changes
    await urlDoc.save();

    res.json({
      shortId: urlDoc.shortId,
      longUrl: urlDoc.longUrl,
      accessCount: urlDoc.accessCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;