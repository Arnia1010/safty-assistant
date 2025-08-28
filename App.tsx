
import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { InspectionForm } from './components/InspectionForm';
import { Checklist } from './components/Checklist';
import { Recommendation } from './components/Recommendation';
import { Voltage, NetworkType, Answers, Rule, BuildingType } from './types';
import { RULES } from './constants/rules';

function App() {
  const [voltage, setVoltage] = useState<Voltage>(Voltage.NONE);
  const [networkType, setNetworkType] = useState<NetworkType>(NetworkType.NONE);
  const [buildingType, setBuildingType] = useState<BuildingType>(BuildingType.NONE);
  const [answers, setAnswers] = useState<Answers>({});

  const { filteredRules, needsBuildingType } = useMemo(() => {
    if (voltage === Voltage.NONE || networkType === NetworkType.NONE) {
      return { filteredRules: [], needsBuildingType: false };
    }

    const potentialRules = RULES.filter(
      (rule) => rule.voltage === voltage && (!rule.networkType || rule.networkType === networkType)
    );

    const hasSpecificBuildingRules = potentialRules.some(r => !!r.buildingType);

    if (hasSpecificBuildingRules && buildingType === BuildingType.NONE) {
      return { filteredRules: [], needsBuildingType: true };
    }
    
    const rules = potentialRules.filter(rule => {
        if (!hasSpecificBuildingRules) {
            return true;
        }
        return rule.buildingType === buildingType || !rule.buildingType;
    });

    return { filteredRules: rules, needsBuildingType: hasSpecificBuildingRules };

  }, [voltage, networkType, buildingType]);
  
  const handleReset = () => {
      setVoltage(Voltage.NONE);
      setNetworkType(NetworkType.NONE);
      setBuildingType(BuildingType.NONE);
      setAnswers({});
  }

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Header />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
          <InspectionForm
            voltage={voltage}
            setVoltage={setVoltage}
            networkType={networkType}
            setNetworkType={setNetworkType}
            buildingType={buildingType}
            setBuildingType={setBuildingType}
            onReset={handleReset}
          />
        </div>

        {filteredRules.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-700 border-b-2 border-slate-200 pb-3 mb-4">
                چک‌لیست هوشمند
              </h2>
              <Checklist
                rules={filteredRules}
                answers={answers}
                setAnswers={setAnswers}
              />
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
               <h2 className="text-2xl font-bold text-slate-700 border-b-2 border-slate-200 pb-3 mb-4">
                نظریه پیشنهادی
              </h2>
              <Recommendation rules={filteredRules} answers={answers} />
            </div>
          </div>
        ) : (
          <div className="mt-8 bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            {needsBuildingType && buildingType === BuildingType.NONE ? (
                 <>
                    <h3 className="mt-2 text-lg font-medium text-slate-800">نوع ملک را مشخص کنید</h3>
                    <p className="mt-1 text-sm text-slate-500">
                        برای نمایش چک‌لیست مربوطه، لطفا نوع ملک را از فرم بالا انتخاب کنید.
                    </p>
                </>
            ) : (
                 <>
                    <h3 className="mt-2 text-lg font-medium text-slate-800">چک‌لیست خالی است</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      برای شروع، لطفا سطح ولتاژ و نوع شبکه را از فرم بالا انتخاب کنید.
                    </p>
                </>
            )}
          </div>
        )}
      </main>
       <footer className="text-center p-4 text-sm text-slate-500 mt-8">
        ساخته شده توسط محمد افضلی برای کارشناسان ایمنی برق
      </footer>
    </div>
  );
}

export default App;