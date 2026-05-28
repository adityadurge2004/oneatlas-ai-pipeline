"use client";

export default function WorkflowDiagram() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border">
      <h2 className="text-3xl font-bold mb-6">
        AI Pipeline Workflow
      </h2>

      <div className="space-y-4">

        <div className="bg-blue-100 p-4 rounded-xl">
          1. User enters app idea
        </div>

        <div className="bg-purple-100 p-4 rounded-xl">
          2. AI extracts app intent
        </div>

        <div className="bg-green-100 p-4 rounded-xl">
          3. Database schema generated
        </div>

        <div className="bg-yellow-100 p-4 rounded-xl">
          4. Prisma models generated
        </div>

        <div className="bg-pink-100 p-4 rounded-xl">
          5. APIs + workflows generated
        </div>

        <div className="bg-gray-100 p-4 rounded-xl">
          6. Frontend specifications created
        </div>

      </div>
    </div>
  );
}