
import React from 'react';
import { Voltage, NetworkType, BuildingType } from '../types';

interface InspectionFormProps {
  voltage: Voltage;
  setVoltage: (voltage: Voltage) => void;
  networkType: NetworkType;
  setNetworkType: (type: NetworkType) => void;
  buildingType: BuildingType;
  setBuildingType: (type: BuildingType) => void;
  onReset: () => void;
}

export const InspectionForm: React.FC<InspectionFormProps> = ({ voltage, setVoltage, networkType, setNetworkType, buildingType, setBuildingType, onReset }) => {
  return (
    <div>
        <h2 className="text-2xl font-bold text-slate-700 border-b-2 border-slate-200 pb-3 mb-4">
            اطلاعات بازدید
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
                <label htmlFor="voltage" className="block text-sm font-medium text-slate-700 mb-1">
                    سطح ولتاژ
                </label>
                <select
                    id="voltage"
                    value={voltage}
                    onChange={(e) => setVoltage(e.target.value as Voltage)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md"
                >
                    <option value={Voltage.NONE}>انتخاب کنید...</option>
                    <option value={Voltage.MV}>فشار متوسط</option>
                    <option value={Voltage.LV}>فشار ضعیف</option>
                </select>
            </div>

            <div>
                <label htmlFor="networkType" className="block text-sm font-medium text-slate-700 mb-1">
                    نوع شبکه
                </label>
                <select
                    id="networkType"
                    value={networkType}
                    onChange={(e) => setNetworkType(e.target.value as NetworkType)}
                    disabled={voltage === Voltage.NONE}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md disabled:bg-slate-100 disabled:cursor-not-allowed"
                >
                    <option value={NetworkType.NONE}>انتخاب کنید...</option>
                    <option value={NetworkType.WIRE}>سیمی</option>
                    <option value={NetworkType.SELF_SUPPORTING}>خودنگهدار</option>
                </select>
            </div>
            
            <div>
                <label htmlFor="buildingType" className="block text-sm font-medium text-slate-700 mb-1">
                    نوع ملک
                </label>
                <select
                    id="buildingType"
                    value={buildingType}
                    onChange={(e) => setBuildingType(e.target.value as BuildingType)}
                    disabled={networkType === NetworkType.NONE}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md disabled:bg-slate-100 disabled:cursor-not-allowed"
                >
                    <option value={BuildingType.NONE}>انتخاب کنید...</option>
                    <option value={BuildingType.VILLA}>ویلایی / با حیاط</option>
                    <option value={BuildingType.NO_YARD}>بدون حیاط</option>
                    <option value={BuildingType.COMMERCIAL}>تجاری</option>
                    <option value={BuildingType.AGRICULTURAL}>کشاورزی</option>
                    <option value={BuildingType.GUARD_ROOM}>اتاقک سرایداری</option>
                </select>
            </div>

             <div className="md:flex md:items-end">
                <button
                    onClick={onReset}
                    className="w-full justify-center inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                    شروع مجدد و پاک کردن فرم
                </button>
            </div>
        </div>
        <div className="mt-6">
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                شرح بازدید (اختیاری)
            </label>
            <div className="mt-1">
                <textarea
                    id="description"
                    rows={4}
                    className="shadow-sm focus:ring-cyan-500 focus:border-cyan-500 mt-1 block w-full sm:text-sm border border-slate-300 rounded-md p-2"
                    placeholder="جزئیات بازدید و مشاهدات خود را در اینجا وارد کنید..."
                ></textarea>
            </div>
        </div>
    </div>
  );
};