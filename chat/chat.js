sync function iniciarIA() {
 const { initializeApp } = await import(
 "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js");
 const { initializeAppCheck, ReCaptchaEnterpriseProvider,
 getToken } = await import(
 "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js");
 const { getAI, getGenerativeModel, GoogleAIBackend } = await import(
 "https://www.gstatic.com/firebasejs/13.4.0/firebase-ai.js");
 const app = initializeApp(firebaseConfig);
 if (!appCheck) {
 appCheck = initializeAppCheck(app, {
 provider: new ReCaptchaEnterpriseProvider(chaveRecaptcha),
 isTokenAutoRefreshEnabled: true
 });
 }
 try {
 await getToken(appCheck, true);
 console.log("App Check validado com sucesso!");
 } catch (erro) {
 console.error("Falha na validação do App Check:", erro);
 throw erro;
 }
 const ai = getAI(app, { backend: new GoogleAIBackend() });
 const modelo = getGenerativeModel(ai, {
 model: "gemini-3.8-flash",
 systemInstruction: `
 Você é a Lumina Assistente, da loja Lumina Presentes.
 Seja simpática, educada e acolhedora.
 Responda em português do Brasil.
 Ajude a escolher perfumes, cosméticos e presentes.
 Pergunte sobre preferências e orçamento.
 Utilize respostas curtas e claras.
 Não invente preços, produtos, promoções ou estoque.
 Se não souber uma informação, diga isso.
 Não solicite dados pessoais, senhas ou dados bancários.
 Não afirme que realizou pedidos ou pagamentos.
 `,
 generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
 });
 return modelo.startChat();

