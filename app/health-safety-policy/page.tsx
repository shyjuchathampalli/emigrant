"use client";

export default function HealthSafetyPolicy() {

  return (

    <div className="bg-[#f8fafc] min-h-screen  mt-20">

      {/* Header */}

      <section className="bg-gradient-to-r from-[#0b2150] to-[#c1293e] text-white py-16">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-5xl font-bold">
            Health and Safety Policy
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
            Omfys Technologies UK Ltd is committed to providing a safe and healthy working
            environment for all employees, contractors, visitors, and stakeholders. The company
            recognises its responsibility to ensure that work activities are conducted in a manner
            that protects health, safety, and wellbeing.
          </p>

          <p className="mt-4">
            The company will comply with applicable legislation including the Health and Safety
            at Work etc. Act 1974 and associated regulations.
          </p>

        </PolicySection>


        {/* 2 */}

        <PolicySection number="2" title="Purpose">

          <ul className="list-disc ml-6 space-y-2">

            <li>Promote a safe and healthy workplace</li>

            <li>Prevent workplace accidents, injuries, and health risks</li>

            <li>Ensure compliance with health and safety regulations</li>

            <li>Establish clear responsibilities for health and safety management</li>

          </ul>

        </PolicySection>


        {/* 3 */}

        <PolicySection number="3" title="Scope">

          <p>This policy applies to:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>directors and management</li>

            <li>employees and temporary staff</li>

            <li>contractors and consultants</li>

            <li>visitors to company premises</li>

            <li>individuals working on behalf of the company</li>

          </ul>

        </PolicySection>


        {/* 4 */}

        <PolicySection number="4" title="Company Responsibilities">

          <p>Omfys Technologies UK Ltd will take reasonable steps to:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>provide a safe working environment</li>

            <li>maintain safe equipment and systems of work</li>

            <li>assess and manage workplace risks</li>

            <li>
              provide appropriate information, instruction, and guidance on health and safety
            </li>

            <li>ensure emergency procedures are in place where required</li>

          </ul>

          <p className="mt-4">
            The company will regularly review health and safety practices to ensure they remain
            effective.
          </p>

        </PolicySection>


        {/* 5 */}

        <PolicySection number="5" title="Employee Responsibilities">

          <p>
            Employees and individuals working for the company are expected to:
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>take reasonable care of their own health and safety</li>

            <li>avoid actions that could endanger others</li>

            <li>follow company health and safety procedures</li>

            <li>report hazards, risks, or unsafe conditions promptly</li>

          </ul>

          <p className="mt-4">
            Employees must cooperate with management in maintaining a safe working environment.
          </p>

        </PolicySection>


        {/* 6 */}

        <PolicySection number="6" title="Risk Assessment">

          <p>
            Where appropriate, the company will identify and assess potential risks associated
            with its operations.
          </p>

          <p className="mt-4">Risk assessments may consider:</p>

          <ul className="list-disc ml-6 mt-4 space-y-2">

            <li>workplace environment and equipment</li>

            <li>work-related stress and wellbeing</li>

            <li>remote or hybrid working arrangements</li>

            <li>digital and office-based working conditions</li>

          </ul>

          <p className="mt-4">
            Appropriate measures will be implemented to minimise identified risks.
          </p>

        </PolicySection>


        {/* 7 */}

        <PolicySection number="7" title="Incident Reporting">

          <p>
            Any workplace incident, accident, or safety concern should be reported to
            management as soon as possible.
          </p>

          <p className="mt-4">
            The company will investigate incidents where necessary and take appropriate
            corrective actions to prevent recurrence.
          </p>

        </PolicySection>


        {/* 8 */}

        <PolicySection number="8" title="Remote and Flexible Working">

          <p>
            As a technology company operating with digital systems and flexible working
            arrangements, Omfys Technologies UK Ltd encourages safe working practices
            for employees working remotely.
          </p>

          <p className="mt-4">
            Employees should ensure that their remote working environment is safe,
            ergonomically suitable, and free from avoidable hazards.
          </p>

        </PolicySection>


        {/* 9 */}

        <PolicySection number="9" title="Emergency Procedures">

          <p>
            Where relevant, the company will ensure that employees are aware of emergency
            procedures, including actions to take in the event of fire, medical emergencies,
            or other safety incidents.
          </p>

        </PolicySection>


        {/* 10 */}

        <PolicySection number="10" title="Monitoring and Continuous Improvement">

          <p>
            The company will review its health and safety arrangements periodically to ensure
            continuous improvement and compliance with legal requirements.
          </p>

          <p className="mt-4">
            Employees are encouraged to contribute to improving workplace safety by raising
            suggestions or concerns.
          </p>

        </PolicySection>


        {/* 11 */}

        <PolicySection number="11" title="Policy Review">

          <p>
            This policy will be reviewed periodically to ensure it remains effective and aligned
            with applicable legislation and best practice.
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