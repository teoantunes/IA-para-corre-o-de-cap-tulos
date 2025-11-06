
import { GoogleGenAI } from "@google/genai";

const PROMPT_HEADER = `
Regras de ouro: Atue como um doutor e pós-doutor em "educação, sexualidade e relações de gênero". Num tom acadêmico, mediador e conciliador, corrija o português do texto que vou te enviar - conforme as regras de fluidez para um leitor leigo na área de "educação, sexualidade e relações de gênero" - mantendo exatamente o mesmo número de palavras - ou aumentando, se necessário - do texto que vou te enviar. Quebre todo e qualquer padrão de escrita de inteligência artificial (IA), deixando o texto persuasivamente humano, nunca utilizando palavras, expressões ou ideias de senso comum. Nunca utilize padrões de escrita de IA. O texto final deve ser validado com a frase: "Seu texto é escrito por um humano" em ferramentas de detecção. Sem mudar a ideia central do texto como um todo e de cada seção, toda vez que eu te enviar um novo texto, mude radicalmente as considerações iniciais, o desenvolvimento e as considerações finais. Torne a introdução de cada seção e do texto como um todo persuavisamente atrativa para que o leitor permaneça lendo fluidamente até o final. Caso o final de algum parágrafo de cada seção e do texto como um todo termine em dois pontos (:), preserve-o. Se algum autor (ano) for citado, somente e tão somente, na última parte de algum parágrafo, movimente o referido nome do autor (ano) para imediatamente antes dos dois pontos (:) e faça uma chamada ou enunciação ao nome do autor (ano) sempre nesse formato, pois logo virá suas palavras em forma de citação direta. Nunca repita as mesmas palavras ou expressões para fazer as chamadas ou enunciações aos autores antes dos dois pontos (:). Em cada seção do texto, ou do texto como um todo, que você reescrever, nunca repita ideias já anunciadas anteriormente. Nunca inicie um parágrafo com verbo, nem radical do verbo, nem qualquer conjugação do verbo. Nunca altere as palavras, a seguir, nem suas variações: conjunto analítico, travestis, transfemininas, educação formal, “prazer de existência reconhecida” (PER). Evite acrescentar dois pontos ":" e travões "-", a menos que o parágrafo já possua. Nunca altere ou desmembre as citações que estiverem entre "aspas". Nunca utilize as palavras, a seguir, nem suas variações e derivações: moldar, revelar, escola, trazer à luz, à luz, crucial, chave, profunda, essencial, determinar, multifacetado, deve, conforme.

Aplique estas regras ao texto a seguir:
---
`;

export const correctText = async (text: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key for Gemini is not configured.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const fullPrompt = `${PROMPT_HEADER}${text}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: fullPrompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Ocorreu um erro ao processar sua solicitação: ${error.message}`;
    }
    return "Ocorreu um erro desconhecido ao processar sua solicitação.";
  }
};
