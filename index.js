import express from "express";
import bodyParser from "body-parser";
import twilio from "twilio";

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/api/whatsapp", (req, res) => {
  const msg = req.body.Body.toLowerCase();
  let response = "";

  if (msg.includes("gastei")) {
    const valor = msg.match(/\d+/);
    const categoria = msg.includes("pizza") ? "Alimentação" : "Outros";
    response = `Entendido! Registrei R$${valor} em ${categoria}. 🍕`;
  } else if (msg.includes("resumo")) {
    response = "Você gastou R$420 em alimentação e R$180 em transporte este mês.";
  } else {
    response = "Olá! Envie mensagens como 'Gastei R$50 com mercado' ou 'Resumo do mês'.";
  }

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(response);
  res.type("text/xml").send(twiml.toString());
});

app.listen(3000, () => console.log("Agente de gastos ativo!"));
