#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillCombo.generated.h"

USTRUCT(BlueprintType)
struct FSkillComboSkills
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CooldownMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double StunMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Cost{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Gain{};
};

USTRUCT(BlueprintType)
struct FSkillComboLinks
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString From{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString To{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double AtMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    bool Reset{};
};

USTRUCT(BlueprintType)
struct FSkillComboData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Mana{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double RegenPerSec{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FString> Starters{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillComboSkills> Skills{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillComboLinks> Links{};
};

namespace SkillCombo
{
    inline bool Parse(const FString& Text, FSkillComboData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillComboData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
