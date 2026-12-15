import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import ProfilePresetSelector from '../Components/Assessment/ProfilePresetSelector';
import StudentInfoStep from '../Components/Assessment/StudentInfoStep';
import AcademicScoresStep from '../Components/Assessment/AcademicScoresStep';
import RiasecQuizStep from '../Components/Assessment/RiasecQuizStep';

export default function Assessment({ criteria, majors, riasecQuestions }) {
    const [step, setStep] = useState(1);

    const initialRiasecAnswers = {};
    riasecQuestions.forEach((q) => {
        initialRiasecAnswers[q.id] = {
            category: q.category,
            value: 3,
        };
    });

    const { data, setData, post, processing, errors, setError, clearErrors } = useForm({
        student_name: '',
        student_nisn: '',
        phone: '',
        academic: {
            MAT: 85,
            IPA: 80,
            BIND: 82,
            BING: 80,
        },
        riasec_answers: initialRiasecAnswers,
    });

    const handleAcademicChange = (subject, value) => {
        const numVal = Math.max(0, Math.min(100, Number(value) || 0));
        setData('academic', {
            ...data.academic,
            [subject]: numVal,
        });
    };

    const handleRiasecSelect = (qId, category, val) => {
        setData('riasec_answers', {
            ...data.riasec_answers,
            [qId]: {
                category,
                value: val,
            },
        });
    };

    const loadSampleProfile = (type) => {
        clearErrors('student_name');
        const baseRiasec = { ...data.riasec_answers };

        if (type === 'rpl') {
            setData({
                ...data,
                student_name: 'Muhammad Rifqi (Simulasi RPL)',
                student_nisn: '0078923411',
                phone: '081234567890',
                academic: { MAT: 94, IPA: 85, BIND: 78, BING: 90 },
                riasec_answers: {
                    ...baseRiasec,
                    q_r1: { category: 'RIASEC_R', value: 3 },
                    q_r2: { category: 'RIASEC_R', value: 2 },
                    q_r3: { category: 'RIASEC_R', value: 2 },
                    q_i1: { category: 'RIASEC_I', value: 5 },
                    q_i2: { category: 'RIASEC_I', value: 5 },
                    q_i3: { category: 'RIASEC_I', value: 5 },
                    q_a1: { category: 'RIASEC_A', value: 3 },
                    q_a2: { category: 'RIASEC_A', value: 3 },
                    q_a3: { category: 'RIASEC_A', value: 3 },
                    q_s1: { category: 'RIASEC_S', value: 3 },
                    q_s2: { category: 'RIASEC_S', value: 3 },
                    q_e1: { category: 'RIASEC_E', value: 3 },
                    q_e2: { category: 'RIASEC_E', value: 3 },
                    q_c1: { category: 'RIASEC_C', value: 5 },
                    q_c2: { category: 'RIASEC_C', value: 4 },
                },
            });
        } else if (type === 'dkv') {
            setData({
                ...data,
                student_name: 'Alya Salsabila (Simulasi DKV)',
                student_nisn: '0078923422',
                phone: '081234567891',
                academic: { MAT: 70, IPA: 68, BIND: 88, BING: 92 },
                riasec_answers: {
                    ...baseRiasec,
                    q_r1: { category: 'RIASEC_R', value: 2 },
                    q_r2: { category: 'RIASEC_R', value: 3 },
                    q_r3: { category: 'RIASEC_R', value: 2 },
                    q_i1: { category: 'RIASEC_I', value: 3 },
                    q_i2: { category: 'RIASEC_I', value: 4 },
                    q_i3: { category: 'RIASEC_I', value: 3 },
                    q_a1: { category: 'RIASEC_A', value: 5 },
                    q_a2: { category: 'RIASEC_A', value: 5 },
                    q_a3: { category: 'RIASEC_A', value: 5 },
                    q_s1: { category: 'RIASEC_S', value: 4 },
                    q_s2: { category: 'RIASEC_S', value: 3 },
                    q_e1: { category: 'RIASEC_E', value: 4 },
                    q_e2: { category: 'RIASEC_E', value: 3 },
                    q_c1: { category: 'RIASEC_C', value: 3 },
                    q_c2: { category: 'RIASEC_C', value: 3 },
                },
            });
        } else if (type === 'tb') {
            setData({
                ...data,
                student_name: 'Dinda Kirana (Simulasi TB)',
                student_nisn: '0078923433',
                phone: '081234567892',
                academic: { MAT: 65, IPA: 60, BIND: 85, BING: 78 },
                riasec_answers: {
                    ...baseRiasec,
                    q_r1: { category: 'RIASEC_R', value: 4 },
                    q_r2: { category: 'RIASEC_R', value: 3 },
                    q_r3: { category: 'RIASEC_R', value: 2 },
                    q_i1: { category: 'RIASEC_I', value: 2 },
                    q_i2: { category: 'RIASEC_I', value: 3 },
                    q_i3: { category: 'RIASEC_I', value: 3 },
                    q_a1: { category: 'RIASEC_A', value: 5 },
                    q_a2: { category: 'RIASEC_A', value: 5 },
                    q_a3: { category: 'RIASEC_A', value: 4 },
                    q_s1: { category: 'RIASEC_S', value: 4 },
                    q_s2: { category: 'RIASEC_S', value: 3 },
                    q_e1: { category: 'RIASEC_E', value: 5 },
                    q_e2: { category: 'RIASEC_E', value: 4 },
                    q_c1: { category: 'RIASEC_C', value: 5 },
                    q_c2: { category: 'RIASEC_C', value: 5 },
                },
            });
        } else if (type === 'atph') {
            setData({
                ...data,
                student_name: 'Bagus Pratama (Simulasi ATPH)',
                student_nisn: '0078923444',
                phone: '081234567893',
                academic: { MAT: 72, IPA: 95, BIND: 75, BING: 70 },
                riasec_answers: {
                    ...baseRiasec,
                    q_r1: { category: 'RIASEC_R', value: 5 },
                    q_r2: { category: 'RIASEC_R', value: 5 },
                    q_r3: { category: 'RIASEC_R', value: 5 },
                    q_i1: { category: 'RIASEC_I', value: 4 },
                    q_i2: { category: 'RIASEC_I', value: 4 },
                    q_i3: { category: 'RIASEC_I', value: 5 },
                    q_a1: { category: 'RIASEC_A', value: 2 },
                    q_a2: { category: 'RIASEC_A', value: 2 },
                    q_a3: { category: 'RIASEC_A', value: 2 },
                    q_s1: { category: 'RIASEC_S', value: 3 },
                    q_s2: { category: 'RIASEC_S', value: 3 },
                    q_e1: { category: 'RIASEC_E', value: 4 },
                    q_e2: { category: 'RIASEC_E', value: 4 },
                    q_c1: { category: 'RIASEC_C', value: 4 },
                    q_c2: { category: 'RIASEC_C', value: 4 },
                },
            });
        }
    };

    const validateStudentInfo = () => {
        if (!data.student_name.trim()) {
            setError('student_name', 'Silakan isi nama lengkap terlebih dahulu.');
            document.getElementById('student_name')?.focus();
            return false;
        }
        clearErrors('student_name');
        return true;
    };

    const handleStepChange = (targetStep) => {
        if (step === 1 && targetStep > 1 && !validateStudentInfo()) {
            return;
        }
        setStep(targetStep);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/tes-penjurusan');
    };

    return (
        <AppLayout>
            <Head title="Tes Penjurusan SPK SMARTER" />

            <div className="max-w-3xl mx-auto space-y-8 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                            Tes penjurusan SMARTER
                        </h1>
                        <p className="text-sm text-[#6B7280] mt-1.5">
                            Isi data diri, nilai rapor 4 mapel, dan 15 butir kuesioner minat RIASEC.
                        </p>
                    </div>

                    <ProfilePresetSelector onSelectProfile={loadSampleProfile} />
                </div>

                {/* Stepper Tabs */}
                <div className="flex border-b border-[#E5E7EB] gap-6 overflow-x-auto">
                    {[
                        { stepNum: 1, title: '1. Data diri' },
                        { stepNum: 2, title: '2. Nilai rapor' },
                        { stepNum: 3, title: '3. Minat RIASEC' },
                    ].map((tab) => (
                        <button
                            key={tab.stepNum}
                            type="button"
                            onClick={() => handleStepChange(tab.stepNum)}
                            className={`pb-3 text-sm whitespace-nowrap border-b-2 transition-colors ${
                                step === tab.stepNum
                                    ? 'border-[#144E5A] text-[#111827] font-semibold'
                                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                            }`}
                        >
                            {tab.title}
                        </button>
                    ))}
                </div>

                {/* Form Sections */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {step === 1 && (
                        <StudentInfoStep
                            data={data}
                            setData={setData}
                            errors={errors}
                            clearErrors={clearErrors}
                            onNext={() => {
                                if (validateStudentInfo()) {
                                    setStep(2);
                                }
                            }}
                        />
                    )}

                    {step === 2 && (
                        <AcademicScoresStep
                            data={data}
                            onAcademicChange={handleAcademicChange}
                            onNext={() => setStep(3)}
                            onPrev={() => setStep(1)}
                        />
                    )}

                    {step === 3 && (
                        <RiasecQuizStep
                            riasecQuestions={riasecQuestions}
                            data={data}
                            onRiasecSelect={handleRiasecSelect}
                            onPrev={() => setStep(2)}
                            processing={processing}
                        />
                    )}
                </form>
            </div>
        </AppLayout>
    );
}
