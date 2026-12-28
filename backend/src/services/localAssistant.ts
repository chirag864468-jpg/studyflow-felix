export function createLocalReply(input: string, memory: string[]): string {
  const text = input.trim();
  const lower = text.toLowerCase();

  if (/^(hi|hello|hey|namaste|नमस्ते|हii|hii)(\b|$)/.test(lower)) {
    return "Hello! Main FELIX hoon — abhi Local Mode mein chal raha hoon. Tum mujhse ideas, planning, explanations aur simple questions pooch sakte ho.";
  }
  if (/\/memory|show memory|meri memory|memory dikhao/.test(lower)) {
    return memory.length
      ? `Tumhari saved notes:\n${memory.map((item, index) => `${index + 1}. ${item}`).join("\n")}`
      : "Abhi koi note saved nahi hai. Note save karne ke liye likho: /remember [apna note]";
  }
  if (/what can you do|help|kya kar sakte|commands|madad/.test(lower)) {
    return "Main abhi offline Local Mode mein hoon. Main chat history save kar sakta hoon, explicit notes yaad rakh sakta hoon, basic planning aur explanations mein help kar sakta hoon.\n\nCommands:\n• /remember [note] — note save karo\n• /memory — saved notes dekho\n• /clear-memory — saved notes clear karo";
  }
  if (/time|samay|kitne baje/.test(lower)) {
    return `Mere system ke hisaab se abhi ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} hai.`;
  }
  if (/who are you|tum kaun|your name|naam kya/.test(lower)) {
    return "Main FELIX hoon — tumhara local assistant prototype. Is version mein replies built-in rules se generate hote hain; koi external AI API ya paid service use nahi hoti.";
  }
  if (/thank|thanks|shukriya|धन्यवाद/.test(lower)) {
    return "You're welcome! Aur koi kaam ho toh batao.";
  }
  if (/^(what|why|how|explain|kaise|kyu|kya|batao)/.test(lower)) {
    return "Main tumhari baat samajhne ki koshish kar raha hoon, lekin is free Local Mode mein advanced AI model connected nahi hai. Apna question thoda specific likho — main available built-in guidance de sakta hoon. Advanced AI responses ke liye future mein eligible account se provider connect karna hoga.";
  }
  return `Maine tumhara message receive kar liya: “${text.slice(0, 220)}${text.length > 220 ? "…" : ""}”\n\nAbhi FELIX Local Mode mein hai, isliye main advanced AI ki tarah open-ended jawab generate nahi kar sakta. Main chat history aur tumhare explicitly saved notes locally store kar sakta hoon. Help ke liye “help” likho.`;
}
