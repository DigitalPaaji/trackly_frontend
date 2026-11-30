import ViewLeads from '@/components/LeadsFol/ViewLeads'
import Loder from '@/components/Loder'
import React, { Suspense } from 'react'

const page = () => {
  return (
    <Suspense fallback={<Loder />}>
        <ViewLeads />
    </Suspense>
  )
}

export default page