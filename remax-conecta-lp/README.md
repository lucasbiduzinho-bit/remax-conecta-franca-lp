# RE/MAX Conecta — Landing Page Institucional

Landing page da RE/MAX Conecta — imobiliária em Franca SP, associada à rede RE/MAX.

## Stack
- HTML estático
- CSS vanilla
- JS vanilla (sem build step)
- Hospedagem: Vercel (estático)

## Estrutura
```
remax-conecta-lp/
├── index.html
├── vercel.json
├── README.md
└── assets/
    ├── styles.css
    ├── script.js
    ├── brand/          → logos RE/MAX
    ├── properties/     → fotos do hero e featured
    └── properties-bg/  → fotos do carrossel de fundo
```

## Seções
1. Hero — slogan emocional ("Aqui começa a história da sua próxima casa.")
2. Stats strip — rede RE/MAX em números (111K corretores, 130 unidades no Brasil, 110 países)
3. Imóveis em destaque — carrossel de 18 fotos
4. Atendimento RE/MAX — curadoria + estratégia + consultor dedicado
5. A RE/MAX — história institucional + carrossel de fundo
6. FAQ — perguntas de cliente final
7. CTA final — WhatsApp direto

## Deploy no Vercel
- Framework Preset: `Other`
- Root Directory: `remax-conecta-lp`
- Build / Install / Output Command: vazios

## Pendência (antes do go-live)
Atualizar `WHATSAPP_NUMBER` em `assets/script.js` (linha 1) com o número real da RE/MAX Conecta. Atualmente é placeholder.
