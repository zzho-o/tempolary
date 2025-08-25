"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import RoleHeader from "./components/RoleHeader";
import ResourceLabel from "./components/ResourceLabel";
import PermissionCard from "./components/PermissionCard";
import Image from "next/image";

import { features } from "./model";
import { PermissionState, RoleType } from "./interface";
import { apiRole } from "@/api/auth/roleApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PermissionAction, PermissionResource, ResourceList, RoleAddDto, RolePermissionResDto, RolePermissionUpdateDto } from "@/api/auth";
import PermissionMatrixSkeleton from "./components/PermissionMatrixSkeleton";
import { Loader2Icon } from "lucide-react";
import { LxpSelect } from "@/components";

const UserPermissionsPage = () => {
  const queryClient = useQueryClient();
  const [permissionState, setPermissionState] = useState<PermissionState>({});
  const [selectedRoleType, setSelectedRoleType] = useState<RoleType>();
  const [dynamicRoleTypes, setDynamicRoleTypes] = useState<RoleType[]>([]);
  const [dynamicResources,] = useState(features);

  // api
  // 사용자 유형별 권한 조회
  const { data: rolePermissions, isLoading: isRolePermissionsLoading } = useQuery<RolePermissionResDto[]>({
    queryKey: ["rolePermissions"],
    queryFn: apiRole.getRolePermissions,
  });

  // role 추가
  const { mutate: addRole, isPending: isAddRolePending } = useMutation({
    mutationFn: (props: RoleAddDto) => apiRole.addRole(props),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolePermissions"] });
      setTimeout(() => {
        if (scrollContainerRef.current) {
          const scrollContainer = scrollContainerRef.current;

          // 부드러운 스크롤 애니메이션으로 맨 끝으로 이동
          scrollContainer.scrollTo({
            left: scrollContainer.scrollWidth,
            behavior: 'smooth'
          });
        }
      }, 100);
      // 스크롤 이동을 위한 새로 추가된 사용자 유형 설정
      // setNewlyAddedUserType(res.roleName);
    },
  });

  // role에 권한 추가, 수정, 삭제
  const { mutate: updateRolePermissions } = useMutation({
    mutationFn: (props: RolePermissionUpdateDto) => apiRole.updateRolePermission(props),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolePermissions"] });
    },
  });

  // role에 권한 삭제
  const { mutate: deleteRolePermission } = useMutation({
    mutationFn: (props: RolePermissionUpdateDto) => apiRole.deleteRolePermission(props),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolePermissions"] });
    },
  });

  useEffect(() => {
    if (rolePermissions) {
      setDynamicRoleTypes(rolePermissions?.map(role => ({ id: role.roleId, label: role.roleName, deletable: role.deletable })));
      setPermissionState(rolePermissions?.reduce((acc, role) => {
        acc[role.roleId] = role.permissionList;
        return acc;
      }, {} as PermissionState));
    }
  }, [rolePermissions]);

  useEffect(() => {
    if (dynamicRoleTypes && dynamicRoleTypes.length > 0 && !selectedRoleType) {
      setSelectedRoleType(dynamicRoleTypes[0]);
    }
  }, [dynamicRoleTypes, selectedRoleType]);

  // 데스크톱 스크롤 컨테이너 ref
  const scrollContainerRef = useRef<HTMLDivElement>(null);


  const toggleActive = (roleId: string, feature: string) => {
    setPermissionState((prev) => {
      const userTypePermissions = prev[roleId];
      const featureKey = feature as keyof ResourceList;

      return {
        ...prev,
        [roleId]: {
          ...userTypePermissions,
          [feature]: {
            ...userTypePermissions[featureKey],
            [PermissionAction.ACTIVE]: !userTypePermissions[featureKey].ACTIVE,
          },
        },
      };
    });

    // updateRolePermissions({ roleId: roleId, resource: feature as PermissionResource, action: PermissionAction.ACTIVE });
  };

  const togglePermission = (roleId: string, resource: PermissionResource, action: PermissionAction) => {
    if (permissionState[roleId][resource][action]) {
      deleteRolePermission({ roleId: roleId, resource: resource as PermissionResource, action: action as PermissionAction });
    } else {
      updateRolePermissions({ roleId: roleId, resource: resource as PermissionResource, action: action as PermissionAction });
    }
  };

  const addNewUserType = () => {
    // 랜덤 한글 단어 생성
    const label = "test_" + Math.random().toString(36).substring(2, 5);
    if (label.trim() && !dynamicRoleTypes.find(role => role.label === label.trim())) {
      const newUserTypeName = label.trim();
      // setDynamicRoleTypes([...dynamicRoleTypes, { id: newUserTypeName, label: newUserTypeName, deletable: true }]);

      // // 새로운 사용자 유형의 기본 권한 설정
      // const defaultPermissions: ResourceList = {
      //   [PermissionResource.CALENDAR]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      //   [PermissionResource.NOTICE]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      //   [PermissionResource.MEETING_HUB]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      //   [PermissionResource.WEBINAR]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      //   [PermissionResource.MANAGEMENT]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      //   [PermissionResource.PERSONAL_GROUP]: { [PermissionAction.ACTIVE]: false, [PermissionAction.READ]: false, [PermissionAction.WRITE]: false, [PermissionAction.DELETE]: false, [PermissionAction.UPDATE]: false },
      // };

      // setPermissionState(prev => ({
      //   ...prev,
      //   [newUserTypeName]: defaultPermissions,
      // }));

      addRole({ name: newUserTypeName });

      // 모바일에서는 새로 추가된 사용자 유형을 자동으로 선택
      // setSelectedRoleType({ id: newUserTypeName, label: newUserTypeName, deletable: true });
    }
  };

  return (
    <div className="w-full h-full bg-[#FDFDFD]">
      {/* Desktop Layout */}
      <div className="hidden lg:block px-[40px] pt-[72px]">
        {/* Breadcrumb Section 좀 더 프로젝트에 최적화가 필요함*/}
        <CommonBreadcrumb
          items={[
            { label: "관리", href: "/management" },
            { label: "사용자 유형별 권한관리", isCurrentPage: true },
          ]}
        />

        {/* Add Permission Button */}
        <div className="flex justify-end mb-[24px]">
          <Button
            variant="hy"
            onClick={() => addNewUserType()}
            className="inline-flex h-[36px] px-[10px] py-[9px] items-center gap-[10px] rounded-[8px] bg-[rgba(6,38,169,0.1)] border-0 text-[#0626A9] font-pretendard text-[13px] font-semibold leading-[138.5%] tracking-[0.252px] hover:bg-[rgba(6,38,169,0.15)]"
            disabled={isAddRolePending}
          >
            권한추가
            {isAddRolePending ? <Loader2Icon className="animate-spin w-[16px] h-[16px]" /> : <Image src={"/more_plus.svg"} alt="test" width={16} height={16} />}
          </Button>
        </div>

        {isRolePermissionsLoading ? (
          <PermissionMatrixSkeleton />
        ) : (
          <div ref={scrollContainerRef} className="relative w-full h-[calc(100vh-300px)] overflow-auto">
            {/* Header Row - User Types */}
            <div className="flex gap-[40px] mb-[12px]">
              <div className="min-w-[100px] w-[100px] h-[36px] flex items-center justify-center bg-[rgba(6,38,169,0.1)] rounded-[8px] p-[3px]">
                <span className="text-[#0626A9] font-pretendard text-[13px] font-semibold leading-[138.5%] tracking-[0.252px] text-center whitespace-pre-line">
                  사용자
                </span>
              </div>
              {dynamicRoleTypes.map((userType) => (
                <RoleHeader key={userType.id} role={userType} />
              ))}
            </div>

            {/* Matrix Content */}
            <div className="relative">
              {/* Feature Rows */}
              {dynamicResources.map((resource) => (
                <div key={resource.id} className="flex gap-[40px] mb-[12px]">
                  {/* Feature Label */}
                  <ResourceLabel label={resource.label} />

                  {/* Permission Cards */}
                  {dynamicRoleTypes.map((roleType) => {
                    const roleTypePermissions = permissionState[roleType.id];
                    const resourceKey = resource.id as keyof ResourceList;
                    const resourcePermissions = roleTypePermissions && roleTypePermissions[resourceKey] ? roleTypePermissions[resourceKey] : {
                      [PermissionAction.ACTIVE]: false,
                      [PermissionAction.READ]: false,
                      [PermissionAction.WRITE]: false,
                      [PermissionAction.DELETE]: false,
                      [PermissionAction.UPDATE]: false,
                    };

                    return (
                      <PermissionCard
                        key={`${resource.id}-${roleType.id}`}
                        resource={resource.id as PermissionResource}
                        roleId={roleType.id}
                        resourcePermissions={resourcePermissions}
                        onToggleActive={toggleActive}
                        onTogglePermission={togglePermission}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Layout */}
      <div className="block lg:hidden px-[20px] pt-[54px] pb-[68px]">
        {/* Mobile Breadcrumb */}
        <CommonBreadcrumb
          items={[
            { label: "관리", href: "/management" },
            { label: "사용자 유형별 권한관리", isCurrentPage: true },
          ]}
        />

        {isRolePermissionsLoading ? (
          // [todo]: 모바일 용 스켈레톤 추가
          <PermissionMatrixSkeleton />
        ) : (
          <>
            {/* Mobile Role Type Selector */}
            <LxpSelect
              placeholder="사용자 유형 선택"
              options={dynamicRoleTypes.map((roleType) => ({ label: roleType.label, value: roleType.id }))}
              onChange={(value) => setSelectedRoleType(dynamicRoleTypes.find(roleType => roleType.id === value))}
              className="mb-[12px]"
              value={selectedRoleType?.id}
            />
          

            {/* Mobile Feature Cards */}
            <div className="space-y-[16px] mt-[12px]">
              {dynamicResources.map((feature) => {
                const userTypePermissions = permissionState[selectedRoleType?.id as string];
                const resourceKey = feature.id as keyof ResourceList;
                const resourcePermissions = userTypePermissions && userTypePermissions[resourceKey] ? userTypePermissions[resourceKey] : {
                  [PermissionAction.ACTIVE]: false,
                  [PermissionAction.READ]: false,
                  [PermissionAction.WRITE]: false,
                  [PermissionAction.DELETE]: false,
                  [PermissionAction.UPDATE]: false,
                };

                return (
                  <div key={feature.id} className="space-y-[8px]">
                    {/* Feature Label */}
                    <ResourceLabel label={feature.label} isMobile={true} />

                    {/* Permission Card */}
                    <PermissionCard
                      resource={feature.id as PermissionResource}
                      roleId={selectedRoleType?.id as string}
                      resourcePermissions={resourcePermissions}
                      onToggleActive={toggleActive}
                      onTogglePermission={togglePermission}
                      isMobile={true}
                    />
                  </div>
                );
              })}
            </div>

          </>
        )}
      </div>
    </div>
  );
};

export default UserPermissionsPage; 