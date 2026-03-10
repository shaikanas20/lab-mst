function FAQ() {
  const faqs = [
    {
      question: "When is the event?",
      answer: "The event will be held on March 15, 2026."
    },
    {
      question: "Where is the event?",
      answer: "The event will be held at the Main Auditorium, University Campus."
    },
    {
      question: "Is there a registration fee?",
      answer: "No, the event is completely free for all participants!"
    },
    {
      question: "How can I register?",
      answer: "Click on the Register Now button and fill out the RSVP form."
    }
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Frequently Asked Questions</h2>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
