#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillStatusLab.generated.h"

USTRUCT(BlueprintType)
struct FSkillStatusLabDefinitionsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Kind{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Power{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double DurationMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double TickMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Cap{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Policy{};
};

USTRUCT(BlueprintType)
struct FSkillStatusLabEventsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Ms{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Action{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Status{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Target{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Amount{};
};

USTRUCT(BlueprintType)
struct FSkillStatusLabData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double DurationMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Hp{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double EnemyHp{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillStatusLabDefinitionsItem> Definitions{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillStatusLabEventsItem> Events{};
};

namespace SkillStatusLab
{
    inline bool Parse(const FString& Text, FSkillStatusLabData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillStatusLabData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
