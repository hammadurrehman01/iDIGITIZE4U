import PricingTab from '@/components/core/pricingTab/PricingTab'
import Link from 'next/link'


function Pricing() {
  return (
    <section className='py-[65px]'>
        <div className='max-w-[1330px] x-[10px] mx-auto'>
        <h2 className='text-primary text-[45px] font-extrabold max-lg:text-[25px] text-center'>Digitizing Pricing</h2>
        <div className='mt-[40px]'>
          <PricingTab />
        </div>
        </div>
    </section>
  )
}

export default Pricing