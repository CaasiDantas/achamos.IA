let lastLocation = null;

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { lat, lng } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Localização inválida' });
    }

    lastLocation = {
      lat,
      lng,
      date: new Date().toISOString()
    };

    return res.json({ success: true });
  }

  if (req.method === 'GET') {
    if (!lastLocation) {
      return res
        .status(404)
        .json({ error: 'Nenhuma localização registrada' });
    }

    return res.json(lastLocation);
  }

  res.status(405).json({ error: 'Método não permitido' });
}
