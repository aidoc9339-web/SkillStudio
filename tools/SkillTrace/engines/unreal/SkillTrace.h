#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillTrace.generated.h"

USTRUCT(BlueprintType)
struct FSkillTraceSkillsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Damage{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Mana{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CooldownMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Hits{};
};

USTRUCT(BlueprintType)
struct FSkillTraceEventsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Ms{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Kind{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Cast{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Skill{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Actor{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Target{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Token{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Value{};
};

USTRUCT(BlueprintType)
struct FSkillTraceData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillTraceSkillsItem> Skills{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillTraceEventsItem> Events{};
};

namespace SkillTrace
{
    inline bool Parse(const FString& Text, FSkillTraceData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillTraceData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
