import React, { useState, Fragment } from 'react';
import { PrinterIcon } from 'lucide-react';
export function PRDDocument() {
  return (
    <div className="prd-document bg-white min-h-screen">
      {/* Print button — fixed top right */}
      <div className="print:hidden flex justify-end mb-6">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
          
          <PrinterIcon className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Document container */}
      <article className="max-w-4xl mx-auto bg-white text-slate-800 print:max-w-none print:mx-0">
        {/* ============================================ */}
        {/* DOCUMENT HEADER */}
        {/* ============================================ */}
        <header className="border-b-2 border-slate-800 pb-8 mb-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-400 mb-2">
                Product Requirements Document 
                (This document is not for university purpose, but only real world stakeholder purposes.)
              </p>
              <h1
                className="text-4xl font-bold text-slate-900"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}>
                
                Staff Acknowledgement Tracker
              </h1>
              <p
                className="text-lg text-slate-500 mt-2"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}>
                
                Enterprise Compliance &amp; Policy Change Management Platform
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 text-[10px] font-bold tracking-[0.15em] uppercase rounded">
              Confidential
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Version
              </p>
              <p className="text-slate-800 font-medium">1.0</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Date
              </p>
              <p className="text-slate-800 font-medium">April 12, 2026</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Prepared By
              </p>
              <p className="text-slate-800 font-medium">Mohammad Ali Munawar</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Prepared For
              </p>
              <p className="text-slate-800 font-medium">
                Prepared for discussion with prospective partners and
                stakeholders (Not for university purpose)
              </p>
            </div>
          </div>
        </header>

        {/* ============================================ */}
        {/* TABLE OF CONTENTS */}
        {/* ============================================ */}
        <nav className="mb-12 bg-slate-50 border border-slate-200 rounded-lg p-6 print:bg-white">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
            Table of Contents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-sm">
            <a
              href="#section-1"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                1
              </span>
              Executive Summary
            </a>
            <a
              href="#section-8"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                8
              </span>
              Key User Flows
            </a>
            <a
              href="#section-2"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                2
              </span>
              Problem Statement
            </a>
            <a
              href="#section-9"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                9
              </span>
              Non-Functional Requirements
            </a>
            <a
              href="#section-3"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                3
              </span>
              Product Vision &amp; Objectives
            </a>
            <a
              href="#section-10"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                10
              </span>
              Security &amp; Compliance
            </a>
            <a
              href="#section-4"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                4
              </span>
              Target Users &amp; Personas
            </a>
            <a
              href="#section-11"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                11
              </span>
              Technical Architecture
            </a>
            <a
              href="#section-5"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                5
              </span>
              Functional Requirements
            </a>
            <a
              href="#section-12"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                12
              </span>
              Implementation Roadmap
            </a>
            <a
              href="#section-6"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                6
              </span>
              Information Architecture
            </a>
            <a
              href="#section-13"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                13
              </span>
              Risk Assessment
            </a>
            <a
              href="#section-7"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                7
              </span>
              Data Model
            </a>
            <a
              href="#section-14"
              className="text-slate-600 hover:text-blue-600 transition-colors flex items-baseline gap-2">
              
              <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0">
                14
              </span>
              Appendix
            </a>
          </div>
        </nav>

        {/* ============================================ */}
        {/* SECTION 1: EXECUTIVE SUMMARY */}
        {/* ============================================ */}
        <section id="section-1" className="mb-12 print:break-before-auto">
          <SectionHeading number="1" title="Executive Summary" />
          <div className="border-l-4 border-slate-800 pl-6 py-2 mb-6 bg-slate-50 rounded-r-lg print:bg-white">
            <p className="text-sm text-slate-700 leading-relaxed">
              The <strong>Staff Acknowledgement Tracker (SAT)</strong> is an
              enterprise-grade compliance management platform designed to
              streamline the creation, distribution, and verification of staff
              acknowledgements for policy changes, procedure updates, and
              regulatory requirements. SAT provides organizations with a
              centralized, auditable system that replaces fragmented manual
              processes - eliminating compliance gaps, reducing regulatory risk,
              and delivering real-time visibility into organizational readiness.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-700">
            <p className="font-semibold text-slate-800">
              Key Value Propositions:
            </p>
            <ul className="space-y-2 ml-1">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-800 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Compliance Assurance</strong> - Real-time tracking of
                  acknowledgement status with deadline monitoring, predictive
                  alerts, and automated escalation to ensure 100% staff
                  compliance.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-800 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Audit-Ready Evidence</strong> - Complete, timestamped
                  audit trail with CSV export and print capabilities, providing
                  auditors with immediate access to compliance evidence.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-800 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Operational Efficiency</strong> - Eliminates manual
                  tracking via email and spreadsheets, reducing administrative
                  overhead by an estimated 60–80% while improving accuracy.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-800 rounded-full mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Proactive Risk Management</strong> - Predictive
                  analytics identify at-risk changes and slow responders before
                  deadlines are missed, enabling proactive intervention.
                </span>
              </li>
            </ul>
            <p className="mt-4 text-slate-600">
              <strong>Target Market:</strong> Mid-to-large enterprises operating
              in regulated industries (financial services, healthcare,
              government, professional services) where demonstrable staff
              awareness of policy changes is a regulatory or operational
              requirement.
            </p>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 2: PROBLEM STATEMENT */}
        {/* ============================================ */}
        <section id="section-2" className="mb-12 print:break-before-page">
          <SectionHeading number="2" title="Problem Statement" />
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              Organizations operating under regulatory frameworks (SOX, GDPR,
              ISO 27001, HIPAA, FCA) are required to demonstrate that all
              relevant staff have been informed of, and have acknowledged,
              critical policy and procedure changes. Current approaches to
              managing this process are fundamentally broken:
            </p>

            <SubSectionHeading number="2.1" title="Current Pain Points" />
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/3">
                    Pain Point
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Impact
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Fragmented tracking
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Email, spreadsheets, and paper sign-offs create data silos
                    with no single source of truth
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    No real-time visibility
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Managers cannot determine acknowledgement status without
                    manual follow-up
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Missed deadlines
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    No automated deadline monitoring or escalation leads to
                    compliance gaps
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Audit preparation burden
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Compiling evidence for auditors requires days of manual data
                    gathering across systems
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    No query resolution trail
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Staff questions about changes are handled ad-hoc with no
                    documented resolution history
                  </td>
                </tr>
              </tbody>
            </table>

            <SubSectionHeading number="2.2" title="Cost of Non-Compliance" />
            <p>
              Regulatory penalties for demonstrable non-compliance with staff
              awareness requirements can range from formal warnings to
              significant financial penalties. Beyond direct regulatory risk,
              organizations face reputational damage, operational disruption
              from uninformed staff, and increased audit costs when evidence is
              incomplete or unreliable.
            </p>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 3: PRODUCT VISION & OBJECTIVES */}
        {/* ============================================ */}
        <section id="section-3" className="mb-12">
          <SectionHeading number="3" title="Product Vision & Objectives" />
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <div className="border border-slate-200 rounded-lg p-5 bg-slate-50 print:bg-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Vision Statement
              </p>
              <p
                className="text-base text-slate-800 italic"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}>
                
                "To become the standard platform for enterprise policy
                acknowledgement management - ensuring every employee is
                informed, every acknowledgement is recorded, and every audit is
                effortless."
              </p>
            </div>

            <SubSectionHeading number="3.1" title="Primary Objectives" />
            <ol className="space-y-2 ml-1 list-decimal list-inside marker:text-slate-400 marker:font-mono">
              <li className="pl-2">
                <strong>Achieve 100% acknowledgement visibility</strong> -
                Provide managers with real-time, at-a-glance status of all
                policy acknowledgements across the organization.
              </li>
              <li className="pl-2">
                <strong>Reduce time-to-compliance</strong> - Decrease the
                average time from policy publication to full staff
                acknowledgement through automated reminders and deadline
                tracking.
              </li>
              <li className="pl-2">
                <strong>Eliminate audit preparation overhead</strong> - Enable
                auditors to self-serve compliance evidence with exportable,
                filterable records requiring zero manual compilation.
              </li>
              <li className="pl-2">
                <strong>Enable proactive risk management</strong> - Surface
                compliance risks before they materialize through predictive
                analytics and automated alerting.
              </li>
            </ol>

            <SubSectionHeading number="3.2" title="Success Metrics & KPIs" />
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Metric
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Target
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Measurement
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Overall completion rate
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    ≥ 95% within deadline
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Acknowledged / Total assigned
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Average response time
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">≤ 48 hours</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Time from publish to acknowledgement
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Overdue rate
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">≤ 5%</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Overdue items / Total published
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Audit preparation time
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">≤ 15 minutes</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Time to generate complete evidence report
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 4: TARGET USERS & PERSONAS */}
        {/* ============================================ */}
        <section id="section-4" className="mb-12 print:break-before-page">
          <SectionHeading number="4" title="Target Users & Personas" />
          <div className="space-y-6 text-sm text-slate-700">
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 print:bg-white">
                <h4 className="font-semibold text-slate-800">
                  4.1 - Compliance Manager{' '}
                  <span className="text-xs font-normal text-slate-500 ml-2">
                    (Primary User)
                  </span>
                </h4>
              </div>
              <div className="p-5 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Role
                    </p>
                    <p className="text-slate-700">
                      Creates and distributes policy changes, monitors
                      compliance, manages staff and deadlines.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Access Level
                    </p>
                    <p className="text-slate-700">
                      Full read/write access to all modules including user
                      management, change CRUD, analytics, and evidence.
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Key Jobs-to-be-Done
                  </p>
                  <ul className="space-y-1 text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Create, edit,
                      and publish policy/procedure changes with assigned
                      deadlines
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Monitor
                      real-time acknowledgement progress across all staff
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Send targeted
                      reminders to non-compliant staff
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Respond to staff
                      queries about changes
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Review analytics
                      and predictive alerts for proactive intervention
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 print:bg-white">
                <h4 className="font-semibold text-slate-800">
                  4.2 - Staff Member{' '}
                  <span className="text-xs font-normal text-slate-500 ml-2">
                    (End User)
                  </span>
                </h4>
              </div>
              <div className="p-5 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Role
                    </p>
                    <p className="text-slate-700">
                      Reviews assigned changes, confirms understanding via
                      acknowledgement, and raises questions when clarification
                      is needed.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Access Level
                    </p>
                    <p className="text-slate-700">
                      Read-only access to assigned published changes. Can
                      acknowledge and submit queries.
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Key Jobs-to-be-Done
                  </p>
                  <ul className="space-y-1 text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> View list of
                      assigned changes with clear pending/acknowledged status
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Read full change
                      details and confirm understanding
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Ask questions
                      and receive manager responses
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-amber-50 px-5 py-3 border-b border-slate-200 print:bg-white">
                <h4 className="font-semibold text-slate-800">
                  4.3 - External Auditor{' '}
                  <span className="text-xs font-normal text-slate-500 ml-2">
                    (Compliance Verifier)
                  </span>
                </h4>
              </div>
              <div className="p-5 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Role
                    </p>
                    <p className="text-slate-700">
                      Verifies compliance by reviewing acknowledgement records,
                      analytics, and evidence. Cannot modify any data.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Access Level
                    </p>
                    <p className="text-slate-700">
                      Read-only access to published changes, tracker, analytics,
                      and evidence export. No write operations.
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Key Jobs-to-be-Done
                  </p>
                  <ul className="space-y-1 text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Review overall
                      compliance posture via tracker and analytics
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Drill into
                      individual changes to verify per-staff acknowledgement
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-slate-400">-</span> Export evidence
                      records (CSV) and print reports for audit documentation
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 5: FUNCTIONAL REQUIREMENTS */}
        {/* ============================================ */}
        <section id="section-5" className="mb-12 print:break-before-page">
          <SectionHeading number="5" title="Functional Requirements" />

          <SubSectionHeading
            number="5.1"
            title="Authentication & Access Control" />
          
          <RequirementsTable
            rows={[
            {
              feature: 'Email/password login',
              description:
              'Credential-based authentication with loading state and error feedback',
              priority: 'P0'
            },
            {
              feature: 'Role-based routing',
              description:
              'Automatic dashboard selection based on user role (Manager, Staff, Auditor)',
              priority: 'P0'
            },
            {
              feature: 'Session persistence',
              description:
              'Login state persisted across browser sessions via localStorage',
              priority: 'P0'
            },
            {
              feature: 'Dark mode toggle',
              description:
              'System-wide light/dark theme with persisted preference',
              priority: 'P2'
            }]
            } />
          

          <SubSectionHeading number="5.2" title="Change Management" />
          <RequirementsTable
            rows={[
            {
              feature: 'Create change',
              description:
              'Form with title, description, category, effective date, deadline, status, and staff assignment',
              priority: 'P0'
            },
            {
              feature: 'Edit change',
              description:
              'Inline editing of all change fields with validation',
              priority: 'P0'
            },
            {
              feature: 'Publish / Unpublish',
              description:
              'Toggle change visibility to staff with confirmation dialog',
              priority: 'P0'
            },
            {
              feature: 'Delete change',
              description:
              'Permanent deletion with confirmation and cascading acknowledgement cleanup',
              priority: 'P0'
            },
            {
              feature: 'Bulk operations',
              description:
              'Multi-select with bulk publish and bulk delete actions',
              priority: 'P1'
            },
            {
              feature: 'Category classification',
              description:
              'Seven categories: Policy, Procedure, Security, Compliance, HR, Operations, Other',
              priority: 'P0'
            },
            {
              feature: 'Draft workflow',
              description:
              'Changes can be saved as drafts before publishing to staff',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.3" title="Acknowledgement Tracking" />
          <RequirementsTable
            rows={[
            {
              feature: 'Staff assignment',
              description:
              'Assign changes to specific staff members with select-all capability',
              priority: 'P0'
            },
            {
              feature: 'Acknowledgement action',
              description:
              'Staff confirms understanding with timestamped, immutable record',
              priority: 'P0'
            },
            {
              feature: 'Deadline monitoring',
              description:
              'Automatic status classification: On Track, Approaching (≤3 days), Overdue, Completed',
              priority: 'P0'
            },
            {
              feature: 'Progress visualization',
              description:
              'Per-change progress bars with percentage and fraction display',
              priority: 'P0'
            },
            {
              feature: 'Per-staff drill-down',
              description:
              'View individual acknowledgement status and timestamp for each assigned staff member',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.4" title="Evidence & Audit Trail" />
          <RequirementsTable
            rows={[
            {
              feature: 'Evidence records table',
              description:
              'Comprehensive table of all acknowledgement and reminder records with sorting and filtering',
              priority: 'P0'
            },
            {
              feature: 'CSV export',
              description:
              'Export filtered records as CSV file with all fields',
              priority: 'P0'
            },
            {
              feature: 'Print support',
              description:
              'Print current page or all records with optimized print layout',
              priority: 'P0'
            },
            {
              feature: 'Status filtering',
              description:
              'Filter by Acknowledged, Pending, or Reminder Sent status',
              priority: 'P0'
            },
            {
              feature: 'Date range filtering',
              description:
              'Filter records by date range for targeted evidence retrieval',
              priority: 'P1'
            },
            {
              feature: 'Configurable page size',
              description: 'Adjustable records per page (10, 25, 50, 100)',
              priority: 'P2'
            }]
            } />
          

          <SubSectionHeading number="5.5" title="Analytics & Reporting" />
          <RequirementsTable
            rows={[
            {
              feature: 'Compliance dashboard',
              description:
              'Top-level metrics: completion rate, avg response time, overdue count, active alerts',
              priority: 'P0'
            },
            {
              feature: 'Category breakdown',
              description:
              'Bar chart showing completion percentage by change category',
              priority: 'P1'
            },
            {
              feature: 'Staff performance chart',
              description:
              'Stacked bar chart showing acknowledged, pending, and overdue per staff member',
              priority: 'P1'
            },
            {
              feature: 'Staff performance table',
              description:
              'Detailed table with per-staff metrics including average response time',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.6" title="Predictive Alerts" />
          <RequirementsTable
            rows={[
            {
              feature: 'Overdue critical alerts',
              description:
              'Triggered when changes pass deadline with <50% acknowledgement or zero acknowledgements',
              priority: 'P0'
            },
            {
              feature: 'At-risk deadline alerts',
              description:
              'Triggered when approaching-deadline changes have <50% completion',
              priority: 'P0'
            },
            {
              feature: 'Slow responder alerts',
              description:
              'Triggered when staff average response time exceeds 72 hours',
              priority: 'P1'
            },
            {
              feature: 'Multiple overdue alerts',
              description:
              'Triggered when individual staff have ≥2 overdue acknowledgements',
              priority: 'P1'
            },
            {
              feature: 'Severity classification',
              description:
              'Alerts classified as Critical or Warning with visual differentiation',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.7" title="Query Management" />
          <RequirementsTable
            rows={[
            {
              feature: 'Staff questions',
              description: 'Staff can post questions on any assigned change',
              priority: 'P0'
            },
            {
              feature: 'Manager responses',
              description:
              'Managers can reply to staff queries with threaded conversation',
              priority: 'P0'
            },
            {
              feature: 'Query count badges',
              description:
              'Visual indicators showing question count on change listings',
              priority: 'P1'
            },
            {
              feature: 'Auditor read-only',
              description:
              'Auditors can view all queries and responses but cannot post',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.8" title="Reminder System" />
          <RequirementsTable
            rows={[
            {
              feature: 'Send reminder',
              description:
              'Manager can send in-app reminders to pending staff on overdue/approaching changes',
              priority: 'P0'
            },
            {
              feature: 'Reminder tracking',
              description:
              'Last reminder timestamp displayed with resend capability',
              priority: 'P1'
            },
            {
              feature: 'Staff notification',
              description:
              'Visual banner on staff dashboard when reminder has been received',
              priority: 'P0'
            },
            {
              feature: 'Evidence integration',
              description:
              'Reminder records appear in evidence trail for audit purposes',
              priority: 'P0'
            }]
            } />
          

          <SubSectionHeading number="5.9" title="User Management" />
          <RequirementsTable
            rows={[
            {
              feature: 'Create user',
              description:
              'Add new users with name, email, password, and role assignment',
              priority: 'P0'
            },
            {
              feature: 'Edit user',
              description:
              'Inline editing of user details including role changes',
              priority: 'P0'
            },
            {
              feature: 'Delete user',
              description:
              'Remove user with cascading cleanup of assignments and acknowledgements',
              priority: 'P0'
            },
            {
              feature: 'Role assignment',
              description:
              'Three roles: Manager, Staff, Auditor - with role-specific access controls',
              priority: 'P0'
            },
            {
              feature: 'Duplicate prevention',
              description: 'Email uniqueness validation on create and edit',
              priority: 'P0'
            }]
            } />
          
        </section>

        {/* ============================================ */}
        {/* SECTION 6: INFORMATION ARCHITECTURE */}
        {/* ============================================ */}
        <section id="section-6" className="mb-12 print:break-before-page">
          <SectionHeading number="6" title="Information Architecture" />
          <div className="text-sm text-slate-700 leading-relaxed space-y-4">
            <p>
              The application uses role-based navigation to present each user
              with only the modules relevant to their responsibilities.
            </p>

            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Module
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Manager
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Staff
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Auditor
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Tracker Overview
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-green-600">
                    ✓ (read-only)
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Changes Management
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">
                    ✓ (full CRUD)
                  </td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-green-600">
                    ✓ (read-only)
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Create Change
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    My Changes (List + Detail)
                  </td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Evidence Records
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-green-600">
                    ✓ (with export)
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Analytics & Alerts
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-green-600">
                    ✓ (read-only)
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    User Management
                  </td>
                  <td className="py-2.5 px-4 text-center text-green-600">✓</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                  <td className="py-2.5 px-4 text-center text-slate-300">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 7: DATA MODEL */}
        {/* ============================================ */}
        <section id="section-7" className="mb-12">
          <SectionHeading number="7" title="Data Model" />
          <div className="space-y-6 text-sm text-slate-700">
            <p className="leading-relaxed">
              The system is built around six core entities that capture the full
              lifecycle of policy change acknowledgement.
            </p>

            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/5">
                    Entity
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Key Fields
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-2/5">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    User
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, name, email, password, role
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    System users with role-based access (manager, staff,
                    auditor)
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    Change
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, title, description, effectiveDate, deadline, category,
                    status, createdBy, assignedTo[], createdAt
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Policy/procedure changes requiring staff acknowledgement
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    Acknowledgement
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, changeId, userId, timestamp
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Immutable record of staff acknowledgement with timestamp
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    Query
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, changeId, userId, message, timestamp, responses[]
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Staff questions about specific changes
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    QueryResponse
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, queryId, userId, message, timestamp
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Manager responses to staff queries
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800 font-mono text-xs">
                    Reminder
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                    id, changeId, userId, sentBy, timestamp, message
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Manager-initiated reminders for pending acknowledgements
                  </td>
                </tr>
              </tbody>
            </table>

            <SubSectionHeading number="7.1" title="Change Categories" />
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium rounded">
                Policy
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-purple-50 border border-purple-200 text-purple-700 text-xs font-medium rounded">
                Procedure
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded">
                Security
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium rounded">
                Compliance
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-pink-50 border border-pink-200 text-pink-700 text-xs font-medium rounded">
                HR
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium rounded">
                Operations
              </span>
              <span className="inline-flex items-center px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded">
                Other
              </span>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 8: KEY USER FLOWS */}
        {/* ============================================ */}
        <section id="section-8" className="mb-12 print:break-before-page">
          <SectionHeading number="8" title="Key User Flows" />
          <div className="space-y-6 text-sm text-slate-700">
            <SubSectionHeading
              number="8.1"
              title="Manager: Create → Publish → Monitor → Remind → Complete" />
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-4">
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Create Change
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Assign Staff
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1.5 rounded">
                Publish
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Monitor Progress
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1.5 rounded">
                Send Reminders
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded">
                100% Complete
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              The manager creates a change (optionally as draft), assigns
              relevant staff, and publishes. The tracker provides real-time
              progress visibility. For overdue or approaching-deadline items,
              the manager can send targeted reminders. Predictive alerts surface
              risks proactively. The flow completes when all assigned staff have
              acknowledged.
            </p>

            <SubSectionHeading
              number="8.2"
              title="Staff: View → Read → Acknowledge → Query" />
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-4">
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                View Assigned Changes
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Read Details
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded">
                Acknowledge
              </span>
              <span className="text-slate-400">or</span>
              <span className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1.5 rounded">
                Ask Question
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Staff see a card-based list of assigned changes with clear
              pending/acknowledged status. Reminder banners highlight urgent
              items. After reading the full change description, staff confirm
              understanding with a single click. If clarification is needed,
              they can post questions and receive manager responses.
            </p>

            <SubSectionHeading
              number="8.3"
              title="Auditor: Review → Verify → Export Evidence" />
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-4">
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Review Tracker
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Verify Per-Staff Status
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded">
                Review Analytics
              </span>
              <span className="text-slate-400">→</span>
              <span className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1.5 rounded">
                Export CSV / Print
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Auditors access the system in read-only mode. They review the
              tracker for overall compliance posture, drill into individual
              changes to verify per-staff acknowledgements, and export evidence
              records as CSV or print reports for audit documentation. All data
              is available without requiring manager assistance.
            </p>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 9: NON-FUNCTIONAL REQUIREMENTS */}
        {/* ============================================ */}
        <section id="section-9" className="mb-12">
          <SectionHeading number="9" title="Non-Functional Requirements" />
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/4">
                  Requirement
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Specification
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Performance
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  All views render within 200ms. Table sorting and filtering
                  operate client-side for instant response.
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Accessibility
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Semantic HTML, ARIA labels on interactive elements, keyboard
                  navigation support, proper heading hierarchy.
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Responsive Design
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Mobile-first responsive layout. Sidebar collapses to slide-out
                  drawer on screens below 1024px.
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Browser Support
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Modern browsers (Chrome, Firefox, Safari, Edge) with ES2020+
                  support.
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Data Persistence
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Current: localStorage (client-side). Production: Backend API
                  with relational database.
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Scalability
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Architecture designed to support 500+ users and 1,000+ changes
                  with backend migration.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* ============================================ */}
        {/* SECTION 10: SECURITY & COMPLIANCE */}
        {/* ============================================ */}
        <section id="section-10" className="mb-12 print:break-before-page">
          <SectionHeading number="10" title="Security & Compliance" />
          <div className="space-y-6 text-sm text-slate-700">
            <SubSectionHeading
              number="10.1"
              title="Role-Based Access Control Matrix" />
            
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Capability
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Manager
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Staff
                  </th>
                  <th className="text-center py-2.5 px-4 font-semibold text-slate-700">
                    Auditor
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2 px-4 text-slate-800">
                    Create / Edit / Delete changes
                  </td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 text-slate-800">
                    Publish / Unpublish changes
                  </td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2 px-4 text-slate-800">
                    View published changes
                  </td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    All
                  </td>
                  <td className="py-2 px-4 text-center text-blue-600 font-medium">
                    Assigned only
                  </td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    All
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 text-slate-800">
                    Acknowledge changes
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">N/A</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Own
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2 px-4 text-slate-800">Send reminders</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 text-slate-800">Post queries</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Own
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2 px-4 text-slate-800">Export evidence</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 text-slate-800">Manage users</td>
                  <td className="py-2 px-4 text-center text-green-600 font-medium">
                    Full
                  </td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                  <td className="py-2 px-4 text-center text-slate-400">None</td>
                </tr>
              </tbody>
            </table>

            <SubSectionHeading number="10.2" title="Audit Trail Capabilities" />
            <ul className="space-y-2 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                Every acknowledgement is recorded with an immutable timestamp
                and user identifier
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                Reminder actions are logged with sender, recipient, and
                timestamp
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                Query threads maintain complete conversation history with
                timestamps
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                Evidence records can be exported as CSV or printed for offline
                audit documentation
              </li>
            </ul>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 11: TECHNICAL ARCHITECTURE */}
        {/* ============================================ */}
        <section id="section-11" className="mb-12">
          <SectionHeading number="11" title="Technical Architecture" />
          <div className="space-y-6 text-sm text-slate-700">
            <SubSectionHeading number="11.1" title="Technology Stack" />
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/4">
                    Layer
                  </th>
                  <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                    Technology
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    UI Framework
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    React 18 with TypeScript
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Styling
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Tailwind CSS with responsive utility classes
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Charts
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Recharts (composable React charting library)
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Notifications
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Sonner (toast notification system)
                  </td>
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    Icons
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Lucide React (consistent icon library)
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2.5 px-4 font-medium text-slate-800">
                    State Management
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    React useState + module-level state with localStorage
                    persistence
                  </td>
                </tr>
              </tbody>
            </table>

            <SubSectionHeading number="11.2" title="Architecture Approach" />
            <p className="leading-relaxed text-slate-600">
              The current MVP employs a client-side architecture with all
              business logic and data management handled in the browser. Data is
              persisted via localStorage, enabling full functionality without a
              backend server. This architecture is designed for rapid
              prototyping and demonstration, with a clear migration path to a
              server-side API architecture in Phase 2.
            </p>
            <p className="leading-relaxed text-slate-600 mt-2">
              The codebase follows a component-based architecture with clear
              separation of concerns: page-level components handle routing and
              layout, feature components encapsulate business logic, and a
              centralized data module provides a consistent API for all data
              operations.
            </p>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 12: IMPLEMENTATION ROADMAP */}
        {/* ============================================ */}
        <section id="section-12" className="mb-12 print:break-before-page">
          <SectionHeading number="12" title="Implementation Roadmap" />
          <div className="space-y-0 text-sm">
            {/* Phase 1 */}
            <div className="border-l-4 border-green-500 pl-5 py-4 mb-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-green-50 border border-green-200 text-green-700 text-xs font-bold rounded">
                  PHASE 1
                </span>
                <span className="text-xs text-slate-500">
                  Current - MVP Complete
                </span>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">
                Foundation & Core Features
              </h4>
              <ul className="space-y-1 text-slate-600 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Role-based
                  authentication and dashboards
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Full change
                  lifecycle management (CRUD, publish, bulk operations)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Acknowledgement
                  tracking with deadline monitoring
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Evidence export
                  (CSV) and print capabilities
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Analytics dashboard
                  with predictive alerts
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> Query management and
                  reminder system
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span> User management with
                  role assignment
                </li>
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="border-l-4 border-blue-500 pl-5 py-4 mb-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold rounded">
                  PHASE 2
                </span>
                <span className="text-xs text-slate-500">
                  Q2 2026 - Production Readiness
                </span>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">
                Backend Infrastructure & Security
              </h4>
              <ul className="space-y-1 text-slate-600 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Backend REST API
                  with relational database (PostgreSQL)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Proper
                  authentication with JWT tokens and password hashing
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Email notifications
                  for new changes and reminders
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Comprehensive audit
                  log for all data modifications
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> File attachments for
                  changes (PDF, DOCX support)
                </li>
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="border-l-4 border-purple-500 pl-5 py-4 mb-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold rounded">
                  PHASE 3
                </span>
                <span className="text-xs text-slate-500">
                  Q3 2026 - Enterprise Features
                </span>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">
                Enterprise Integration & Scale
              </h4>
              <ul className="space-y-1 text-slate-600 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> SSO integration
                  (SAML 2.0 / OIDC) for enterprise authentication
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Department and team
                  grouping for targeted change distribution
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Slack / Microsoft
                  Teams integration for notifications
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Bulk import (CSV)
                  for changes and users
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Custom deadline per
                  user/department
                </li>
              </ul>
            </div>

            {/* Phase 4 */}
            <div className="border-l-4 border-amber-500 pl-5 py-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold rounded">
                  PHASE 4
                </span>
                <span className="text-xs text-slate-500">
                  Q4 2026 - Platform Maturity
                </span>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">
                Advanced Analytics & Platform
              </h4>
              <ul className="space-y-1 text-slate-600 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> REST / GraphQL API
                  for third-party integrations
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Multi-language
                  support (i18n) for global organizations
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Advanced analytics
                  with trend analysis and compliance scoring
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Multi-tenant
                  architecture for SaaS deployment
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">○</span> Mobile application
                  (React Native)
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* SECTION 13: RISK ASSESSMENT */}
        {/* ============================================ */}
        <section id="section-13" className="mb-12">
          <SectionHeading number="13" title="Risk Assessment" />
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Risk
                </th>
                <th className="text-center py-2.5 px-4 font-semibold text-slate-700 w-20">
                  Impact
                </th>
                <th className="text-center py-2.5 px-4 font-semibold text-slate-700 w-24">
                  Likelihood
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Mitigation Strategy
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Data loss (localStorage)
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-red-50 text-red-700 text-xs font-semibold rounded">
                    High
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Phase 2 migration to server-side database with backup strategy
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Authentication security
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-red-50 text-red-700 text-xs font-semibold rounded">
                    High
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-red-50 text-red-700 text-xs font-semibold rounded">
                    High
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Phase 2 implementation of JWT tokens, password hashing
                  (bcrypt), and session management
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Scalability limitations
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Architecture designed for backend migration; component
                  structure supports server-side data fetching
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  User adoption resistance
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-green-50 text-green-700 text-xs font-semibold rounded">
                    Low
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Intuitive UI design, minimal training required, clear value
                  proposition for all user roles
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  Regulatory requirement changes
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-green-50 text-green-700 text-xs font-semibold rounded">
                    Low
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Flexible category system and configurable workflows
                  accommodate evolving requirements
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4 font-medium text-slate-800">
                  No offline access
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-green-50 text-green-700 text-xs font-semibold rounded">
                    Low
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded">
                    Medium
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-600">
                  Progressive Web App (PWA) capabilities planned for Phase 4
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* ============================================ */}
        {/* SECTION 14: APPENDIX */}
        {/* ============================================ */}
        <section id="section-14" className="mb-12 print:break-before-page">
          <SectionHeading number="14" title="Appendix" />

          <SubSectionHeading number="A" title="Glossary" />
          <table className="w-full text-sm border-collapse mb-8">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/4">
                  Term
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Definition
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-slate-800">SAT</td>
                <td className="py-2 px-4 text-slate-600">
                  Staff Acknowledgement Tracker - the product described in this
                  document
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-slate-800">Change</td>
                <td className="py-2 px-4 text-slate-600">
                  A policy, procedure, or regulatory update that requires staff
                  acknowledgement
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-slate-800">
                  Acknowledgement
                </td>
                <td className="py-2 px-4 text-slate-600">
                  A timestamped record confirming a staff member has read and
                  understood a change
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-slate-800">
                  Overdue
                </td>
                <td className="py-2 px-4 text-slate-600">
                  A change that has passed its acknowledgement deadline with
                  pending staff
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-slate-800">
                  Predictive Alert
                </td>
                <td className="py-2 px-4 text-slate-600">
                  System-generated warning based on compliance risk patterns
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-slate-800">
                  Evidence Record
                </td>
                <td className="py-2 px-4 text-slate-600">
                  An exportable audit trail entry documenting an
                  acknowledgement, reminder, or action
                </td>
              </tr>
            </tbody>
          </table>

          <SubSectionHeading number="B" title="Change Categories" />
          <table className="w-full text-sm border-collapse mb-8">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/5">
                  Category
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Description
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/3">
                  Example
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-blue-700">Policy</td>
                <td className="py-2 px-4 text-slate-600">
                  Organizational policies and guidelines
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  Updated Remote Work Policy
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-purple-700">
                  Procedure
                </td>
                <td className="py-2 px-4 text-slate-600">
                  Operational procedures and workflows
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  New Expense Reporting Procedure
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-red-700">Security</td>
                <td className="py-2 px-4 text-slate-600">
                  Information security and cybersecurity
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  Mandatory Security Training
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-emerald-700">
                  Compliance
                </td>
                <td className="py-2 px-4 text-slate-600">
                  Regulatory and legal compliance
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  GDPR Data Handling Update
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-pink-700">HR</td>
                <td className="py-2 px-4 text-slate-600">
                  Human resources and employment
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  Annual Leave Policy Update
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 px-4 font-medium text-amber-700">
                  Operations
                </td>
                <td className="py-2 px-4 text-slate-600">
                  Operational and facility changes
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  Office Renovation Schedule
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2 px-4 font-medium text-slate-700">Other</td>
                <td className="py-2 px-4 text-slate-600">
                  Miscellaneous changes
                </td>
                <td className="py-2 px-4 text-slate-500 italic">
                  General announcements
                </td>
              </tr>
            </tbody>
          </table>

          <SubSectionHeading number="C" title="Demo Environment Credentials" />
          <div className="border border-amber-200 bg-amber-50 rounded-lg p-4 mb-4 print:bg-white">
            <p className="text-xs font-semibold text-amber-700 mb-2">
              ⚠ FOR DEMONSTRATION PURPOSES ONLY - NOT PRODUCTION CREDENTIALS
            </p>
          </div>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Role
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Name
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Email
                </th>
                <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
                  Password
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium rounded">
                    Manager
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">Sarah Mitchell</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  sarah@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  manager123
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded">
                    Staff
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">Mike Johnson</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  mike@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  staff123
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded">
                    Staff
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">Emma Wilson</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  emma@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  staff123
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded">
                    Staff
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">James Brown</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  james@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  staff123
                </td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium rounded">
                    Staff
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">Lisa Chen</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  lisa@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  staff123
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2.5 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium rounded">
                    Auditor
                  </span>
                </td>
                <td className="py-2.5 px-4 text-slate-800">Alex Turner</td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  auditor@company.com
                </td>
                <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">
                  auditor123
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* ============================================ */}
        {/* DOCUMENT FOOTER */}
        {/* ============================================ */}
        <footer className="border-t-2 border-slate-800 pt-6 mt-16">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div>
              <p className="font-semibold text-slate-500">
                Staff Acknowledgement Tracker - Product Requirements Document
              </p>
              <p>Version 1.0 · April 12, 2026 · Confidential</p>
            </div>
            <div className="text-right">
              <p>Prepared by Mohammad Ali Munawar</p>
              <p>© 2026 All rights reserved.</p>
            </div>
          </div>
        </footer>
      </article>

      {/* Print-specific styles */}
      <style>{`
        @media print {
          .prd-document { background: white !important; padding: 0 !important; }
          .prd-document article { max-width: none !important; margin: 0 !important; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      `}</style>
    </div>);

}
/* ============================================ */
/* HELPER COMPONENTS */
/* ============================================ */
function SectionHeading({ number, title }: {number: string;title: string;}) {
  return (
    <div className="mb-5 pb-3 border-b border-slate-200">
      <h2
        className="text-2xl font-bold text-slate-900"
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif'
        }}>
        
        <span className="text-slate-400 font-mono text-lg mr-3">{number}</span>
        {title}
      </h2>
    </div>);

}
function SubSectionHeading({
  number,
  title



}: {number: string;title: string;}) {
  return (
    <h3
      className="text-base font-semibold text-slate-800 mt-6 mb-3"
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif'
      }}>
      
      <span className="text-slate-400 font-mono text-sm mr-2">{number}</span>
      {title}
    </h3>);

}
function RequirementsTable({
  rows






}: {rows: {feature: string;description: string;priority: string;}[];}) {
  return (
    <table className="w-full text-sm border-collapse mb-6">
      <thead>
        <tr className="border-b-2 border-slate-300">
          <th className="text-left py-2.5 px-4 font-semibold text-slate-700 w-1/4">
            Feature
          </th>
          <th className="text-left py-2.5 px-4 font-semibold text-slate-700">
            Description
          </th>
          <th className="text-center py-2.5 px-4 font-semibold text-slate-700 w-20">
            Priority
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) =>
        <tr
          key={i}
          className={`border-b border-slate-200 ${i % 2 === 0 ? 'bg-slate-50/50' : ''}`}>
          
            <td className="py-2.5 px-4 font-medium text-slate-800">
              {row.feature}
            </td>
            <td className="py-2.5 px-4 text-slate-600">{row.description}</td>
            <td className="py-2.5 px-4 text-center">
              <span
              className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded ${row.priority === 'P0' ? 'bg-red-50 text-red-700' : row.priority === 'P1' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
              
                {row.priority}
              </span>
            </td>
          </tr>
        )}
      </tbody>
    </table>);

}