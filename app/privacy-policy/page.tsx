"use client";

export default function GDPRPolicy() {

  return (

    <div className="bg-[#f8fafc] min-h-screen mt-20">

      {/* Header */}

      <section className="bg-gradient-to-r from-[#0b2150] to-[#c1293e] text-white py-16">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-5xl font-bold">
            Data Protection & GDPR Policy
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
            Omfys Technologies UK Ltd is committed to protecting the privacy and security of personal
            data. The company processes personal information in accordance with applicable data
            protection laws, including the UK General Data Protection Regulation and the Data
            Protection Act 2018.
          </p>

          <p className="mt-4">
            The company ensures that personal data is handled responsibly, transparently, and securely
            across all its operations and digital platforms.
          </p>

        </PolicySection>


        {/* 2 */}

        <PolicySection number="2" title="Purpose">

          <ul className="list-disc ml-6 space-y-2">

            <li>Ensure compliance with UK data protection legislation</li>

            <li>Protect personal data processed by the company</li>

            <li>
              Establish clear principles for the collection, use, storage, and sharing of data
            </li>

            <li>
              Promote transparency and accountability in data processing activities
            </li>

          </ul>

        </PolicySection>


        {/* 3 */}

        <PolicySection number="3" title="Scope">

          <p>This policy applies to:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>Directors and employees</li>

            <li>Contractors and consultants</li>

            <li>Third-party service providers</li>

            <li>
              All personal data processed by Omfys Technologies UK Ltd in the course of its
              business operations
            </li>

          </ul>

          <p className="mt-4">
            This includes data processed through digital platforms such as eMigrant and other
            company systems.
          </p>

        </PolicySection>


        {/* 4 */}

        <PolicySection number="4" title="Definition of Personal Data">

          <p>
            Personal data refers to any information relating to an identified or identifiable individual.
          </p>

          <p className="mt-4">Examples include:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>names and contact details</li>
            <li>identification documents</li>
            <li>employment information</li>
            <li>visa or immigration-related data</li>
            <li>financial or transactional data</li>
            <li>digital identifiers such as IP addresses</li>

          </ul>

          <p className="mt-4">
            Certain categories of data, such as health or biometric data, may be considered special
            category data and require additional safeguards.
          </p>

        </PolicySection>


        {/* 5 */}

        <PolicySection number="5" title="Data Protection Principles">

          <div className="space-y-6">

            <Principle
              title="Lawfulness, Fairness, and Transparency"
              text="Data will be processed lawfully and transparently with a clear legal basis."
            />

            <Principle
              title="Purpose Limitation"
              text="Personal data will only be collected for specified and legitimate purposes."
            />

            <Principle
              title="Data Minimisation"
              text="Only the minimum amount of personal data necessary for the intended purpose will be collected."
            />

            <Principle
              title="Accuracy"
              text="Personal data will be kept accurate and up to date where possible."
            />

            <Principle
              title="Storage Limitation"
              text="Data will not be retained longer than necessary for the purposes for which it was collected."
            />

            <Principle
              title="Integrity and Confidentiality"
              text="Appropriate security measures will be implemented to protect data against unauthorised access, loss, or misuse."
            />

          </div>

        </PolicySection>


        {/* 6 */}

        <PolicySection number="6" title="Lawful Basis for Processing">

          <p>
            Personal data processed by the company may rely on one or more lawful bases including:
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>contractual necessity</li>
            <li>legitimate business interests</li>
            <li>legal or regulatory obligations</li>
            <li>consent where required</li>

          </ul>

        </PolicySection>


        {/* 7 */}

        <PolicySection number="7" title="Data Security">

          <p>
            Omfys Technologies UK Ltd implements appropriate technical and organisational measures
            to protect personal data.
          </p>

          <p className="mt-4">These may include:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>secure cloud-based systems</li>
            <li>controlled access to sensitive information</li>
            <li>encryption and secure data storage</li>
            <li>regular monitoring of system access and security</li>

          </ul>

          <p className="mt-4">
            Employees and contractors are required to handle personal data securely and responsibly.
          </p>

        </PolicySection>


        {/* 8 */}

        <PolicySection number="8" title="Data Sharing">

          <p>
            Personal data will only be shared with third parties when necessary and lawful.
          </p>

          <p className="mt-4">Third parties receiving data must:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>comply with applicable data protection regulations</li>
            <li>process the data only for agreed purposes</li>
            <li>implement appropriate security measures</li>

          </ul>

          <p className="mt-4">
            Examples may include regulatory authorities, service providers, or professional advisers.
          </p>

        </PolicySection>


        {/* 9 */}

        <PolicySection number="9" title="Data Retention">

          <p>
            Personal data will be retained only for as long as necessary to fulfil its intended
            purpose or to comply with legal obligations.
          </p>

          <p className="mt-4">
            Retention periods may vary depending on regulatory requirements, contractual obligations,
            or operational needs.
          </p>

        </PolicySection>


        {/* 10 */}

        <PolicySection number="10" title="Individual Rights">

          <p>
            Individuals whose data is processed by the company have certain rights under data
            protection laws, including:
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>the right to access their personal data</li>
            <li>the right to request correction of inaccurate data</li>
            <li>the right to request deletion of data in certain circumstances</li>
            <li>the right to restrict or object to processing</li>
            <li>the right to data portability where applicable</li>

          </ul>

          <p className="mt-4">
            Requests will be handled in accordance with legal requirements.
          </p>

        </PolicySection>


        {/* 11 */}

        <PolicySection number="11" title="Reporting Data Breaches">

          <p>
            Any suspected data breach must be reported immediately to company management.
          </p>

          <p className="mt-4">
            The company will assess the breach and take appropriate action, including notifying
            relevant authorities if required by law.
          </p>

        </PolicySection>


        {/* 12 */}

        <PolicySection number="12" title="Responsibilities">

          <p>
            All employees and contractors must comply with this policy when handling personal data.
          </p>

          <p className="mt-4">
            Management is responsible for ensuring appropriate governance and oversight of data
            protection practices.
          </p>

        </PolicySection>


        {/* 13 */}

        <PolicySection number="13" title="Policy Review">

          <p>
            This policy will be reviewed periodically to ensure continued compliance with
            applicable laws and evolving best practices.
          </p>

        </PolicySection>


        {/* Approval */}

        <section className="bg-[#0b2150] text-white p-10 rounded-2xl shadow-xl">

          <h3 className="text-xl font-semibold mb-4">Approval</h3>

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



function Principle({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-6 border border-gray-200 rounded-xl bg-[#f8fafc]">

      <h4 className="font-semibold text-[#0b2150] mb-2">
        {title}
      </h4>

      <p>{text}</p>

    </div>
  );
}