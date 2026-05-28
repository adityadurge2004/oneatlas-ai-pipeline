"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import WorkflowDiagram from "@/components/WorkflowDiagram";

export default function Home() {

  const [prompt, setPrompt] = useState(
    "Build a CRM for real estate agents with WhatsApp notifications"
  );

  const [result, setResult] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  async function generateIntent() {
    try {
      setLoading(true);

      const response = await fetch("/api/generate", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          prompt,
        }),
      });

      const data = await response.json();

      setResult(data);

      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        });
      }, 300);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-200">

          {/* NAVBAR */}

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">

            <div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-center md:text-left">
                OneAtlas AI Pipeline
              </h1>

              <p className="text-gray-600 text-lg mt-3 max-w-2xl">
                Convert plain English app ideas into structured AI-generated
                architecture, database schemas, Prisma models, APIs, and workflows.
              </p>
            </div>

            <div className="flex gap-4">

              
              <button className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition">
                
              <div className="flex gap-4">

  <a
    href="https://github.com/"
    target="_blank"
    className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
  >
    GitHub
  </a>

</div>
              </button>

            </div>

          </div>

          {/* TEXTAREA */}

          <textarea
            className="w-full border border-gray-300 bg-white text-black p-5 rounded-3xl shadow-sm focus:outline-none focus:ring-2 focus:ring-black transition min-h-[220px]"
            placeholder="Describe your app..."
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
          />

          {/* GENERATE BUTTON */}

          <div className="flex justify-center">

            <button
              onClick={generateIntent}
              disabled={loading}
              className={`mt-6 px-8 py-4 rounded-2xl font-semibold shadow-xl transition-all duration-300 text-white
              ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              }`}
            >

              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin w-5 h-5" />
                  Generating...
                </span>
              ) : (
                "Generate App Intent"
              )}

            </button>

          </div>

          {/* RESULTS */}

          {result && (

            <div className="mt-16 space-y-14">

              {/* APP INTENT */}

              <div>

                <h2 className="text-4xl font-bold mb-6">
                  App Intent
                </h2>

                <div className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-200">

                  <p>
                    <strong>App Name:</strong>{" "}
                    {result.intent?.appName}
                  </p>

                  <p className="mt-3">
                    <strong>App Type:</strong>{" "}
                    {result.intent?.appType}
                  </p>

                  <div className="mt-5">

                    <strong>
                      Features:
                    </strong>

                    <ul className="list-disc ml-6 mt-3 space-y-1">

                      {result.intent?.features?.map(
                        (
                          feature: string,
                          index: number
                        ) => (
                          <li key={index}>
                            {feature}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                  <div className="mt-5">

                    <strong>
                      Entities:
                    </strong>

                    <ul className="list-disc ml-6 mt-3 space-y-1">

                      {result.intent?.entities?.map(
                        (
                          entity: string,
                          index: number
                        ) => (
                          <li key={index}>
                            {entity}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                </div>

              </div>

              {/* DATABASE SCHEMA */}

              <div>

                <h2 className="text-4xl font-bold mb-6">
                  Database Schema
                </h2>

                <div className="space-y-6">

                  {result.schema?.map(
                    (
                      entity: any,
                      index: number
                    ) => (

                      <div
                        key={index}
                        className="bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-md"
                      >

                        <h3 className="text-2xl font-bold">
                          {entity.name}
                        </h3>

                        <p className="text-gray-600 mt-1">
                          Table: {entity.tableName}
                        </p>

                        <div className="mt-5">

                          <strong>
                            Fields:
                          </strong>

                          <ul className="mt-3 space-y-3">

                            {entity.fields?.map(
                              (
                                field: any,
                                fieldIndex: number
                              ) => (

                                <li
                                  key={fieldIndex}
                                  className="border border-gray-300 rounded-xl p-3 bg-white"
                                >

                                  <strong>
                                    {field.name}
                                  </strong>{" "}

                                  — {field.type}

                                </li>

                              )
                            )}

                          </ul>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

              {/* PRISMA SCHEMA */}

              <div>

                <h2 className="text-4xl font-bold mb-6">
                  Prisma Schema
                </h2>

                <div className="flex flex-wrap justify-end gap-4 mb-4">

                  {/* COPY BUTTON */}

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        result?.prismaSchema || ""
                      );
                    }}
                    className="bg-black text-white px-5 py-3 rounded-xl shadow-md hover:opacity-90 transition"
                  >
                    Copy Prisma Schema
                  </button>

                  {/* DOWNLOAD PRISMA */}

                  <button
                    onClick={() => {

                      const blob = new Blob(
                        [
                          result?.prismaSchema || "",
                        ],
                        {
                          type: "text/plain",
                        }
                      );

                      const url =
                        URL.createObjectURL(blob);

                      const a =
                        document.createElement("a");

                      a.href = url;

                      a.download =
                        "schema.prisma";

                      a.click();

                    }}
                    className="bg-blue-600 text-white px-5 py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
                  >
                    Download Prisma
                  </button>

                  
                </div>

                <pre className="bg-black text-green-400 p-6 rounded-2xl overflow-auto shadow-2xl text-sm">
                  {result?.prismaSchema}
                </pre>

              </div>
              <div className="mt-14">
  <h2 className="text-4xl font-bold mb-6">
    API Endpoints
  </h2>

  <div className="space-y-6">
    {result?.apiSpec?.map(
      (apiGroup: any, index: number) => (
        <div
          key={index}
          className="bg-white p-6 rounded-2xl shadow border"
        >
          <h3 className="text-2xl font-bold mb-4">
            {apiGroup.entity}
          </h3>

          <div className="space-y-3">
            {apiGroup.endpoints.map(
              (endpoint: any, idx: number) => (
                <div
                  key={idx}
                  className="border rounded-xl p-4"
                >
                  <div className="flex gap-3 items-center">
                    <span className="bg-black text-white px-3 py-1 rounded">
                      {endpoint.method}
                    </span>

                    <code>
                      {endpoint.path}
                    </code>
                  </div>

                  <p className="mt-2 text-gray-600">
                    {endpoint.description}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      )
    )}
  </div>
</div>

              {/* APP SPECIFICATION */}
               {/* DOWNLOAD APP SPEC */}

                  <button
                    onClick={() => {

                      const blob = new Blob(
                        [
                          JSON.stringify(
                            result.appSpec,
                            null,
                            2
                          ),
                        ],
                        {
                          type: "application/json",
                        }
                      );

                      const url =
                        URL.createObjectURL(blob);

                      const a =
                        document.createElement("a");

                      a.href = url;

                      a.download =
                        "app-spec.json";

                      a.click();

                    }}
                    className="bg-green-600 text-white px-5 py-3 rounded-xl shadow-md hover:bg-green-700 transition"
                  >
                    Download App Spec
                  </button>

              <div>

                <h2 className="text-4xl font-bold mb-6">
                  App Specification
                </h2>

                <div className="space-y-8">

                  {/* PAGES */}

                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">

                    <h3 className="text-2xl font-bold mb-5">
                      Pages
                    </h3>

                    <ul className="space-y-3">

                      {result?.appSpec?.pages?.map(
                        (
                          page: any,
                          index: number
                        ) => (

                          <li
                            key={index}
                            className="border border-gray-300 p-4 rounded-xl bg-white"
                          >

                            <strong>
                              {page.name}
                            </strong>

                            <p>
                              Route: {page.route}
                            </p>

                            <p>
                              Layout: {page.layout}
                            </p>

                          </li>

                        )
                      )}

                    </ul>

                  </div>

                  {/* GENERATED APIs */}

                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">

                    <h3 className="text-2xl font-bold mb-5">
                      Generated APIs
                    </h3>

                    <div className="space-y-4">

                      {result?.appSpec?.apiEndpoints?.map(
                        (
                          api: any,
                          index: number
                        ) => (

                          <div
                            key={index}
                            className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"
                          >

                            <p>
                              <strong>Method:</strong>{" "}
                              {api.method}
                            </p>

                            <p>
                              <strong>Path:</strong>{" "}
                              {api.path}
                            </p>

                            <p>
                              <strong>Description:</strong>{" "}
                              {api.description}
                            </p>

                          </div>

                        )
                      )}

                    </div>

                  </div>
                  <div className="mt-14">
  <h2 className="text-4xl font-bold mb-6">
    Generated CRUD Pages
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {result?.crudPages?.map(
      (page: any, index: number) => (
        <div
          key={index}
          className="bg-white p-6 rounded-2xl shadow-lg border"
        >
          <h3 className="text-2xl font-bold mb-3">
            {page.pageName}
          </h3>

          <p className="text-gray-600 mb-4">
            Route: {page.route}
          </p>

          <div className="mb-4">
            <strong>Columns:</strong>

            <div className="flex flex-wrap gap-2 mt-2">
              {page.tableColumns.map(
                (column: string, idx: number) => (
                  <span
                    key={idx}
                    className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                  >
                    {column}
                  </span>
                )
              )}
            </div>
          </div>

          <div>
            <strong>Actions:</strong>

            <div className="flex gap-2 mt-2">
              {page.actions.map(
                (action: string, idx: number) => (
                  <span
                    key={idx}
                    className="bg-black text-white px-3 py-1 rounded-lg text-sm"
                  >
                    {action}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )
    )}

  </div>
</div>

                  {/* WORKFLOW STUBS */}

                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">

                    <h3 className="text-2xl font-bold mb-5">
                      Workflow Stubs
                    </h3>

                    <ul className="space-y-3">

                      {result?.appSpec?.workflowStubs?.map(
                        (
                          workflow: any,
                          index: number
                        ) => (

                          <li
                            key={index}
                            className="border border-gray-300 p-4 rounded-xl bg-white"
                          >

                            <strong>
                              {workflow.name}
                            </strong>

                            <p className="mt-2">
                              Integration:{" "}
                              {workflow.integration}
                            </p>

                            <p>
                              Action:{" "}
                              {workflow.action}
                            </p>
                            <a
  href={`https://wa.me/919999999999?text=${encodeURIComponent(
    `Hello from ${result?.intent?.appName}`
  )}`}
  target="_blank"
  className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
>
  Open WhatsApp Workflow
</a>

                          </li>

                        )
                      )}

                    </ul>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

      </div>
          <div className="mt-14">
          <WorkflowDiagram />
         </div>
    </div>
  );
}