"use client";

export default function DiversityPolicy() {

  return (

    <div className="bg-[#f8fafc] min-h-screen mt-20">

      {/* Header */}

      <section className="bg-gradient-to-r from-[#0b2150] to-[#c1293e] text-white py-16">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-5xl font-bold">
            Diversity and Inclusion Policy
          </h1>

          <p className="mt-4 text-lg opacity-90">
            Omfys Technologies UK Ltd
          </p>

        </div>

      </section>


      {/* Content */}

      <main className="max-w-4xl mx-auto px-6 py-16 space-y-12 text-gray-700 leading-relaxed">


        {/* 1 */}

        <PolicySection number="1" title="Policy Statement">

          <p>
            Omfys Technologies UK Ltd is committed to fostering a diverse, inclusive, and respectful
            workplace where all individuals are treated with fairness, dignity, and respect. The company
            recognises that diversity strengthens innovation, collaboration, and decision-making, and it
            is committed to ensuring equal opportunities for all employees and stakeholders.
          </p>

          <p className="mt-4">
            The company operates in accordance with applicable UK legislation, including the Equality
            Act 2010, and promotes a culture that values differences in background, perspective, and
            experience.
          </p>

        </PolicySection>


        {/* 2 */}

        <PolicySection number="2" title="Purpose">

          <ul className="list-disc ml-6 space-y-2">

            <li>Promote equality of opportunity in employment and professional development</li>

            <li>Foster an inclusive workplace culture that respects diversity</li>

            <li>Prevent discrimination, harassment, and unfair treatment</li>

            <li>Ensure compliance with relevant equality legislation</li>

          </ul>

        </PolicySection>


        {/* 3 */}

        <PolicySection number="3" title="Scope">

          <p>This policy applies to:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>Directors and officers</li>
            <li>Employees and temporary staff</li>
            <li>Contractors and consultants</li>
            <li>Job applicants and recruitment processes</li>
            <li>Business partners and stakeholders interacting with the company</li>

          </ul>

        </PolicySection>


        {/* 4 */}

        <PolicySection number="4" title="Commitment to Equality">

          <p>
            Omfys Technologies UK Ltd is committed to ensuring that individuals are not discriminated
            against based on characteristics including, but not limited to:
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>age</li>
            <li>disability</li>
            <li>gender or gender identity</li>
            <li>marital or civil partnership status</li>
            <li>pregnancy or maternity</li>
            <li>race, ethnicity, or nationality</li>
            <li>religion or belief</li>
            <li>sexual orientation</li>

          </ul>

          <p className="mt-4">
            All employment decisions will be based on merit, qualifications, and business needs.
          </p>

        </PolicySection>


        {/* 5 */}

        <PolicySection number="5" title="Inclusive Workplace Culture">

          <p>
            The company aims to create an environment where:
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>employees feel respected and valued</li>

            <li>different perspectives and ideas are welcomed</li>

            <li>collaboration and mutual respect are encouraged</li>

            <li>workplace behaviour reflects professionalism and inclusion</li>

          </ul>

          <p className="mt-4">
            Any form of harassment, bullying, or discriminatory behaviour will not be tolerated.
          </p>

        </PolicySection>


        {/* 6 */}

        <PolicySection number="6" title="Recruitment and Career Development">

          <p>
            The company is committed to fair and transparent recruitment processes.
          </p>

          <p className="mt-4">Key principles include:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>equal opportunity in hiring decisions</li>

            <li>selection based on skills, qualifications, and experience</li>

            <li>fair access to training and professional development</li>

            <li>promotion based on merit and performance</li>

          </ul>

        </PolicySection>


        {/* 7 */}

        <PolicySection number="7" title="Responsibilities">

          <h4 className="font-semibold text-[#0b2150]">
            Management Responsibilities
          </h4>

          <p className="mt-2">
            Leadership and management are responsible for:
          </p>

          <ul className="list-disc ml-6 mt-2 space-y-2">

            <li>promoting inclusive workplace practices</li>

            <li>ensuring policies are applied consistently</li>

            <li>addressing any concerns related to discrimination or unfair treatment</li>

          </ul>


          <h4 className="font-semibold text-[#0b2150] mt-6">
            Employee Responsibilities
          </h4>

          <p className="mt-2">
            Employees are expected to:
          </p>

          <ul className="list-disc ml-6 mt-2 space-y-2">

            <li>treat colleagues and stakeholders with respect</li>

            <li>support inclusive workplace practices</li>

            <li>report any concerns related to discrimination or harassment</li>

          </ul>

        </PolicySection>


        {/* 8 */}

        <PolicySection number="8" title="Reporting Concerns">

          <p>
            Employees and stakeholders who believe they have experienced or witnessed
            discrimination, harassment, or unfair treatment are encouraged to report their concerns.
          </p>

          <p className="mt-4">
            Reports can be made through internal management channels or through the company’s
            whistleblowing procedures. All concerns will be handled confidentially and investigated
            appropriately.
          </p>

        </PolicySection>


        {/* 9 */}

        <PolicySection number="9" title="Monitoring and Continuous Improvement">

          <p>
            Omfys Technologies UK Ltd will periodically review its diversity and inclusion practices
            to ensure they remain effective and aligned with legal and ethical standards.
          </p>

          <p className="mt-4">
            The company aims to continuously improve its workplace culture and promote diversity
            across its operations.
          </p>

        </PolicySection>


        {/* 10 */}

        <PolicySection number="10" title="Policy Review">

          <p>
            This policy will be reviewed periodically to ensure ongoing compliance with applicable
            laws and best practices.
          </p>

        </PolicySection>


        {/* Approval */}

        <section className="bg-[#0b2150] text-white p-10 rounded-2xl shadow-xl">

          <h3 className="text-xl font-semibold mb-4">
            Approval
          </h3>

          <p>Approved by the Board of Directors</p>

          <p>Omfys Technologies UK Ltd</p>

          <p className="mt-4 text-sm opacity-80">
            Date: 18 Jan 2026
          </p>

        </section>

      </main>

    </div>
  );
}



function PolicySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

      <div className="flex items-center gap-4 mb-6">

        <div className="w-10 h-10 bg-[#0b2150]/10 text-[#0b2150] font-bold flex items-center justify-center rounded-lg">
          {number}
        </div>

        <h2 className="text-2xl font-semibold text-[#0b2150]">
          {title}
        </h2>

      </div>

      {children}

    </section>
  );
}