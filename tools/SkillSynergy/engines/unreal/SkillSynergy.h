#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillSynergy.generated.h"

USTRUCT(BlueprintType)
struct FSkillSynergySkillsItem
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
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double UptimePct{};
};

USTRUCT(BlueprintType)
struct FSkillSynergyEffectsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString From{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString To{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double BonusPct{};
};

USTRUCT(BlueprintType)
struct FSkillSynergyData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double ManaPerSec{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double MaxSize{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Limit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double WarningPct{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillSynergySkillsItem> Skills{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillSynergyEffectsItem> Effects{};
};

namespace SkillSynergy
{
    inline bool Parse(const FString& Text, FSkillSynergyData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillSynergyData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
