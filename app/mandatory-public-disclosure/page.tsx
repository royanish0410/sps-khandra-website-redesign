"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { FileText, Users, Building2, BookOpen } from "lucide-react"

export default function MandatoryPublicDisclosurePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const generalInfo = [
    { label: "Name of the School", value: "Sanskriti Public School" },
    { label: "Affiliation No.", value: "531551" },
    { label: "School Code", value: "41525" },
    { label: "Address", value: "Village Khandra, P.O. Shera, Panipat, Haryana (132113)" },
    { label: "Principal Name & Qualification", value: "Ms. Jyoti Gehlawat (M.A, M.Ed)" },
    { label: "School email ids", value: "spskhandra@gmail.com" },
    { label: "Contact Details", value: "9050435037, 8396035037" },
  ]

  const documents = [
    "Copies Of Affiliation/Upgradation Letter And Recent Extension Of Affiliation",
    "Copies Of Societies/Trust/Company Registration/Renewal Certificate",
    "Copy Of No Objection Certificate (NOC)",
    "Copies Of Recognition Certificate",
    "Copy Of Building Safety Certificate",
    "Copy Of Fire Safety Certificate",
    "Copy Of The DEO Certificate",
    "Copy Of valid Water, Health & Sanitation Certificate",
  ]

  const resultAcademics = [
    "Fee Structure",
    "Annual Academic Calendar - Junior",
    "Annual Academic Calendar - Senior",
    "Exam Calendar",
    "List Of Management Committee",
    "List Of Parents Teacher's Association",
    "Board Exams Result",
  ]

  const staffInfo = [
    { label: "Principal", value: "1" },
    { label: "Total No. Of Teachers", value: "28" },
    { label: "PGT", value: "11" },
    { label: "TGT", value: "5" },
    { label: "PRT", value: "12" },
    { label: "PTI", value: "1" },
    { label: "Teachers Section Ratio", value: "1:1.5" },
    { label: "Details Of Special Educator", value: "1" },
    { label: "Details of Counsellor and Wellness Teacher", value: "1" },
  ]

  return (
    <main className="w-full">
      <Header />
      {isLoaded && (
        <>
          <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="mb-16 animate-fadeIn">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                  Mandatory Public <span className="text-primary">Disclosure</span>
                </h1>
                <p className="text-lg text-foreground/70">
                  As per CBSE guidelines, here is the complete information about Sanskriti Public School.
                </p>
              </div>

              {/* General Information */}
              <div className="mb-16 animate-fadeIn" style={{ animationDelay: "100ms" }}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">General Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white rounded-xl shadow-md p-8 border border-border/20">
                  {generalInfo.map((item, index) => (
                    <div
                      key={index}
                      className="pb-6 border-b border-border/10 last:border-b-0 md:last:border-b-0 md:odd:border-r md:odd:border-b"
                    >
                      <p className="text-sm font-semibold text-foreground/60 mb-2">{item.label}</p>
                      <p className="text-foreground font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents */}
              <div className="mb-16 animate-fadeIn" style={{ animationDelay: "200ms" }}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Documents</h2>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8 border border-border/20">
                  <ol className="space-y-3">
                    {documents.map((doc, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="font-semibold text-primary min-w-fit">{index + 1}.</span>
                        <span className="text-foreground">{doc}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Staff Information */}
              <div className="mb-16 animate-fadeIn" style={{ animationDelay: "300ms" }}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Staff (Teaching)</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white rounded-xl shadow-md p-8 border border-border/20">
                  {staffInfo.map((item, index) => (
                    <div
                      key={index}
                      className="pb-6 border-b border-border/10 last:border-b-0 md:last:border-b-0 md:odd:border-r md:odd:border-b"
                    >
                      <p className="text-sm font-semibold text-foreground/60 mb-2">{item.label}</p>
                      <p className="text-lg font-bold text-primary">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Result & Academics */}
              <div className="mb-16 animate-fadeIn" style={{ animationDelay: "400ms" }}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Result & Academics</h2>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8 border border-border/20">
                  <ol className="space-y-3">
                    {resultAcademics.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="font-semibold text-primary min-w-fit">{index + 1}.</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* School Infrastructure */}
              <div className="mb-16 animate-fadeIn" style={{ animationDelay: "500ms" }}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">School Infrastructure</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-md p-8 border border-border/20">
                    <div className="space-y-4">
                      <div className="pb-4 border-b border-border/10">
                        <p className="text-sm font-semibold text-foreground/60 mb-2">Total Campus Area</p>
                        <p className="text-2xl font-bold text-primary">12,473 sq meters</p>
                      </div>
                      <div className="pb-4 border-b border-border/10">
                        <p className="text-sm font-semibold text-foreground/60 mb-2">No. & Size of Classrooms</p>
                        <p className="text-lg font-semibold text-foreground">22 (1087 sq mtr)</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground/60 mb-2">No. & Size of Laboratories</p>
                        <p className="text-lg font-semibold text-foreground">5 (276 sq mtr)</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-md p-8 border border-border/20">
                    <div className="space-y-4">
                      <div className="pb-4 border-b border-border/10">
                        <p className="text-sm font-semibold text-foreground/60 mb-2">Internet Facility</p>
                        <p className="text-lg font-bold text-primary">Yes</p>
                      </div>
                      <div className="pb-4 border-b border-border/10">
                        <p className="text-sm font-semibold text-foreground/60 mb-2">Sanitation Facilities</p>
                        <ul className="text-foreground space-y-1">
                          <li>Girls Toilets: 12</li>
                          <li>Boys Toilets: 15</li>
                          <li>Staff Toilets: 8</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="mt-16 p-8 bg-primary/10 rounded-xl border border-primary/20 text-center animate-fadeIn"
                style={{ animationDelay: "600ms" }}
              >
                <p className="text-foreground/70">
                  For more information, please contact the school office or visit our campus.
                </p>
              </div>
            </div>
          </div>
          <Footer />
        </>
      )}
    </main>
  )
}
