'use client';
import * as React from 'react';

export interface PlanTypeCardSelectProps {
  legend?: string;
  options: string[];
  selectedLabel?: string;
  onSelect: (label: string) => void;
  /** Use a unique name if you render multiple groups on the same page */
  name?: string;
  /** Optional extra classes for the outer wrapper */
  className?: string;
}

const PlanTypeCardSelect: React.FC<PlanTypeCardSelectProps> = ({
  legend = 'Plan Type',
  options,
  selectedLabel,
  onSelect,
  name = 'planTypeDesktop',
  className,
}) => {
  return (
    <div
      className={[
        'bg-[linear-gradient(180deg,_rgba(19,_81,_156,_0.3)_0%,_rgba(116,_181,_255,_0)_100%)] rounded-[12px] p-[1px]',
        className || '',
      ].join(' ')}
    >
      <fieldset className="bg-white rounded-[11px] p-3">
      <div className="text-[9px] text-black uppercase leading-none mb-2 pl-1">
                                                      {/* label + tooltip trigger */}
                                                      <div className='flex items-center gap-2'>
                                                <span className='text-[8px] text-[#13519C] font-medium uppercase leading-none'>
                                                    Plan Type
                                                </span>
                                                <div className='relative group inline-block'>
                                                    {/* the little “i” circle */}
                                                    <div
                                                        className='
              w-3 h-3 
              bg-[#e7e7e7a9] 
              text-[#13519C] 
              text-[8px] 
              font-semibold 
              rounded-full 
              flex items-center justify-center 
              cursor-pointer
            '>
                                                        i
                                                    </div>
                                                    {/* the tooltip panel */}
                                                    <div
                                                        className='
              pointer-events-none 
              absolute 
                -left-5 top-full 
                -translate-x-1 mt-1 
              z-20 
            w-[260px]  md:w-[460px] 
              bg-white 
              border border-[#D0D0D0] 
              rounded-[4px] 
              shadow-[0_4px_12px_rgba(0,0,0,0.08)] 
              opacity-0 
              group-hover:opacity-100 
              transition-opacity duration-200
            '>
                                                        <div className='p-3'>
                                                            {/* first grey box */}
                                                            <p className='text-[10px] font-semibold text-[#333] mb-1'>
                                                                Comprehensive/Standard
                                                            </p>
                                                            <p className='mt-1 text-[8px] text-[#666]'>
                                                                This insurance
                                                                plan covers
                                                                against loss or
                                                                damage to your
                                                                own car or
                                                                damage to other'
                                                                vehicle or
                                                                property or
                                                                injuries to a
                                                                third-part. This
                                                                includes:
                                                            </p>
                                                            <div className='bg-[#F5F5F5] border border-[#E0E0E0] rounded-[3px] p-2 mt-1'>
                                                                <ul className='list-disc list-inside text-[9px] text-[#444] space-y-1'>
                                                                    <li>
                                                                        Third-Party
                                                                        Liability
                                                                    </li>
                                                                    <li>
                                                                        Own
                                                                        Damage –
                                                                        indemnity
                                                                        for
                                                                        damage
                                                                        to your
                                                                        own car
                                                                        due to
                                                                        accident
                                                                    </li>
                                                                    <li>
                                                                        Theft –
                                                                        indemnity
                                                                        for loss
                                                                        of your
                                                                        own
                                                                        whole
                                                                        car as
                                                                        result
                                                                        of theft
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            {/* second grey box */}
                                                            <p className='text-[10px] font-semibold text-[#333] mt-2'>
                                                                Third-Party
                                                            </p>
                                                            <p className='mt-1 text-[8px] text-[#666]'>
                                                                This insurance
                                                                plan covers
                                                                against all sums
                                                                including
                                                                claimant's costs
                                                                and expanses
                                                                which you shall
                                                                become legally
                                                                liable to pay in
                                                                respect of:
                                                            </p>
                                                            <div className='bg-[#F5F5F5] border border-[#E0E0E0] rounded-[3px] p-2 mt-2'>
                                                                <ul className='list-disc list-inside text-[9px] text-[#444] space-y-1'>
                                                                    <li>
                                                                        Death of
                                                                        or
                                                                        bodily
                                                                        injury
                                                                        to any
                                                                        person
                                                                    </li>
                                                                    <li>
                                                                        Damage
                                                                        to
                                                                        third-party’s
                                                                        property
                                                                    </li>
                                                                    <li>
                                                                        Legal
                                                                        service
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            {/* footer text */}
                                                            <p className='text-[10px] font-semibold text-[#333] mt-2'>
                                                                What is
                                                                Third-Party?
                                                            </p>
                                                            <p className='mt-1 text-[8px] text-[#666]'>
                                                                Anyone else who
                                                                is not a party
                                                                of the contract
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
        </div>

        <div className="space-y-2">
          {options.map((label, i) => {
            const selected = label === selectedLabel;
            return (
              <label
                key={label}
                htmlFor={`${name}-${i}`}
                className={[
                  'flex items-start gap-3 p-2 rounded-[8px] cursor-pointer transition-colors',
                  selected ? 'bg-[#1E96FC0D] ring-1 ring-[#1E96FC]' : 'hover:bg-[#1E96FC0A]',
                ].join(' ')}
              >
                <input
                  id={`${name}-${i}`}
                  type="radio"
                  name={name}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#1E96FC]"
                  checked={selected}
                  onChange={() => onSelect(label)}
                />
                <span className="text-[12px] text-[#2D2D2D] leading-snug">
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
};

export default PlanTypeCardSelect;
