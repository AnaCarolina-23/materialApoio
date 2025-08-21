import '../css/Material.css'
import React from 'react';
import seta from "../assets/seta.png";
import '../css/Material.css'

type AccordionProps = {
  question: string;
  answer: string;
};

function Accordion({ question, answer }: AccordionProps) {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

return (
    <article>
      <button
        style={{
          display: "flex",
          borderTop: "none",
          borderLeft: "none",
          borderRight: "none",
          borderBottom: "3px solid #393939",
          backgroundColor: "#a584cf",
          width: "90%",
          textAlign: "left",
          alignItems: "center",
          paddingLeft: "0.5%",
          paddingBottom: "0.5%",
          fontFamily: "arial",
          fontStyle: "normal",
          fontWeight: 700,
          borderRadius: 0,
        }}
        onClick={toggleAccordion}
      >
        <div
          style={{
            display: "flex",
            alignItems: "left",
            padding: "1% 1%",
            gap: "2vw",
          }}
        >
          <img
            src={seta}
            alt="Seta"
            style={{
              width: "1.5vw",
              height: "1.5vw",
              paddingTop: "1.3vw",
              transition: "transform 0.3s ease",
              transform: isOpen ? "rotate(-90deg)" : "rotate(0deg)",
            }}
          />
          <h2 style={{
            fontSize: "1.2vw",
            textAlign: "center",
            padding: "1vw"
          }}>{question}</h2>
        </div>
      </button>

      {isOpen && <p
      style={{
        fontSize: "1.2vw",
        color: "#393939",
        maxWidth: "87.7%",
        padding: "2vw 1vw",
        backgroundColor: "white"
      }}>{answer}</p>}
    </article>
  );
}

function PergMater() {
  const faqs: AccordionProps[] = [
    {
      question: "O que exatamente faz um líder de célula?",
      answer:
        "Facilita os encontros, cuida dos membros, acompanha espiritualmente o grupo, mantém contato com a liderança da igreja e ajuda no crescimento da célula.",
    },
    {
      question: "Será que eu tenho o perfil certo para ser líder de célula?",
      answer:
        "Muitos acham que precisam ser perfeitos ou ter muita experiência, mas o essencial é ter coração disposto, amor pelas pessoas e obediência ao chamado.",
    },
    {
      question: "E se eu tiver medo de falar em público ou me sentir inseguro?",
      answer:
        "Quase todo líder já passou por isso. A prática traz confiança, e a dependência de Deus te faz crescer. Você não lidera sozinho.",
    },
    {
      question: "Como cuidar de pessoas tão diferentes?",
      answer:
        "Com amor, escuta e oração. É normal ter perfis diversos, e o Espírito Santo capacita a lidar com cada um com sabedoria.",
    },
    {
      question: "Como lidar com crises pessoais e continuar liderando?",
      answer:
        "Com apoio. Líder também precisa de cuidado. Fale com sua liderança, peça cobertura em oração e, se necessário, tire um tempo para se restaurar.",
    },
    {
      question: "E se minha célula não crescer?",
      answer:
        "Nem sempre o crescimento é visível logo. O crescimento espiritual também conta! Mas é bom avaliar com a supervisão o que pode ser melhorado.",
    },
  ];

  return (
    <div className='pergMater'
    style={{
        backgroundColor: "#f6efe9",
    }}>
        <div className="loopingMater">
          <div className="looping">
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
          </div>
          <div className="looping" aria-hidden="true">
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
            Mateus 28:19 • IDE •&nbsp;
          </div>
        </div>
      <div>
        <h1
          style={{
            color: "#393939",
            textAlign: "left",
            paddingBottom: "3%",
            fontFamily: "RocaTwoBold",
            fontSize: "4vw",
          }}
        >
          Dúvidas Frequentes
        </h1>

        {faqs.map((faq, index) => (
          <Accordion key={index} question={faq.question} answer={faq.answer} />
        ))}

        <div style={{
            padding: "2%",
            color: "#393939",
            }}
        >
          Sua dúvida não está aqui?
          <a href="/support"> Contate-nos</a>
        </div>
      </div>
    </div>
  );
}

export default PergMater;