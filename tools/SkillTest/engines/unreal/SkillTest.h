#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillTest.generated.h"

USTRUCT(BlueprintType)
struct FSkillTestSkillsItem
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
struct FSkillTestObservedItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString CaseId{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    bool Actual{};
};

USTRUCT(BlueprintType)
struct FSkillTestData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Range{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillTestSkillsItem> Skills{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillTestObservedItem> Observed{};
};

namespace SkillTest
{
    inline bool Parse(const FString& Text, FSkillTestData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillTestData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
