import React from 'react';

const RemarkSection: React.FC = () => {
  return (
    <div
      className={
        "w-full flex flex-col items-center py-10 px-6 md:px-40 2xl:px-64"
      }
    >
      <p
        style={{ fontWeight: "400", fontFamily: "Arboria-Book" }}
        data-aos="fade-down"
        className=
          "text-start text-[14px] max-[800px]:text-[12px] font-semibold leading-7 opacity-75" 
      >
        Remark
        <br />
        Please answer all the above questions truthfully. If the insured
        conceals the truth or makes a false statement, it will result in the
        voiding of this insurance contract. The insurance company has the right
        to terminate the insurance contract based on sub decree of insurance law of Cambodia. 
        <br />
        <br/>
        The Company does not contact customers through other (communication)
        channels apart from the Company’s official channels under any
        circumstances.
        <br />
        <br />
        Please note that under no circumstances shall the Company be held
        liable or responsible for any claims, losses, damages, expenses, or
        other inconvenience resulting from or in any way connected with such
        communication.
        <br />
        <span>Copyright 2025 Rielverse All Rights Reserved. | Privacy Policy</span>
        <br />
        <span></span><span className="font-sans text-sm font-normal leading-[36px] text-left decoration-slice text-secondary Arboria_font "></span>
      </p>
    </div>
  );

};

export default RemarkSection;
