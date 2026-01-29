import { useMemo, useState } from "react";
import { Paper, TextField, Typography } from "@mui/material";

export default function SumPage() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setc] = useState(0);
  const result = useMemo(() => a + b - c, [a, b, c]);

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Calculadora de Sueldo Neto
      </Typography>

      <TextField
        type="number"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
      <Typography variant="h5" fontWeight={100} gutterBottom></Typography>

      <TextField
        type="number"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      <Typography variant="h5" fontWeight={100} gutterBottom></Typography>
       
       <TextField
        type="number"
        value={c}
        onChange={(e) => setc(Number(e.target.value))}
        sx={{ md: 2 }}
      />
      <Typography variant="h5" fontWeight={100} gutterBottom></Typography>

      <Typography sx={{ mt: 1 }}>
        Sueldo Neto: <strong>{result}</strong>
      </Typography>
    </Paper>
  );
}