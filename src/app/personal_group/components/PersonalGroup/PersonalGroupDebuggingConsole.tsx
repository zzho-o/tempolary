export default function PersonalGroupDebuggingConsole({
  isMyPersonalGroup,
  setIsMyPersonalGroup,
  isEditPersonalGroup,
  setIsEditPersonalGroup,
}: {
  isMyPersonalGroup: boolean;
  setIsMyPersonalGroup: (isMyPersonalGroup: boolean) => void;
  isEditPersonalGroup: boolean;
  setIsEditPersonalGroup: (isEditPersonalGroup: boolean) => void;
}) {
  // 관리자 상태 변경 시 자동으로 내 그룹으로 설정
  const handleAdminChange = (isAdmin: boolean) => {
    setIsEditPersonalGroup(isAdmin);
    if (isAdmin) {
      setIsMyPersonalGroup(true); // 관리자면 자동으로 내 그룹
    }
  };

  // 내 그룹 상태 변경 시 관리자 권한 체크
  const handleMyGroupChange = (isMyGroup: boolean) => {
    setIsMyPersonalGroup(isMyGroup);
    if (!isMyGroup) {
      setIsEditPersonalGroup(false); // 내 그룹이 아니면 관리자 권한 해제
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50">
      <div className="text-sm font-semibold text-gray-700 mb-3 border-b pb-2">🐛 퍼스널 그룹용 디버그 패널</div>

      <div className="space-y-3">
        {/* 퍼스널 그룹 상태 */}
        <div className="space-y-2">
          <div className="text-xs text-gray-500 font-medium">퍼스널 그룹 상태</div>
          <div className="flex gap-2">
            <button
              onClick={() => handleMyGroupChange(true)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                isMyPersonalGroup ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              내 그룹
            </button>
            <button
              onClick={() => handleMyGroupChange(false)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                !isMyPersonalGroup ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              내 그룹 아님
            </button>
          </div>
        </div>

        {/* 관리자 권한 상태 */}
        <div className="space-y-2">
          <div className="text-xs text-gray-500 font-medium">관리자 권한</div>
          <div className="flex gap-2">
            <button
              onClick={() => handleAdminChange(true)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                isEditPersonalGroup ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              관리자
            </button>
            <button
              onClick={() => handleAdminChange(false)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                !isEditPersonalGroup ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              일반 사용자
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
