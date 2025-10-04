

// import { getIndustryInsights } from "@/actions/dashboard";
// import { getUserOnboardingStatus } from "@/actions/user";
// import { redirect } from "next/navigation";
// import React from "react";
// import DashboardView from "./_components/dashboard-view";
// const IndustryInsightsPage = async()=>{

//     const {isOnboarded}=await getUserOnboardingStatus();

//     const insights=await getIndustryInsights();
    
//         if(!isOnboarded)
//         {
//             redirect("/onboarding");
//         }

//     return (
//         <div className="container mx-auto">

//             <DashboardView insights={insights}/>
//         </div>

//     );
    
// };

// export default IndustryInsightsPage;

         

import { getIndustryInsights } from "@/actions/dashboard";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function IndustryInsightsPage() {
  const { isOnboarded } = await getUserOnboardingStatus();

  if (!isOnboarded) {
    redirect("/onboarding");
  }

  const insights = await getIndustryInsights();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Industry Insights</h1>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">Market Outlook</h2>
        <p>{insights.marketOutlook}</p>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">Growth Rate</h2>
        <p>{insights.growthRate}%</p>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">Demand Level</h2>
        <p>{insights.demandLevel}</p>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">Top Skills</h2>
        <ul className="list-disc pl-5">
          {insights.topSkills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">Key Trends</h2>
        <ul className="list-disc pl-5">
          {insights.keyTrends.map((trend, index) => (
            <li key={index}>{trend}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

